import asyncio
import logging
import sys
from datetime import datetime

from aiogram import Bot, Dispatcher, F, Router
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.fsm.storage.memory import MemoryStorage
from aiogram.types import (
    CallbackQuery,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    KeyboardButton,
    Message,
    ReplyKeyboardMarkup,
    ReplyKeyboardRemove,
)
from aiogram.utils.keyboard import InlineKeyboardBuilder, ReplyKeyboardBuilder

import config

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

router = Router()

# Define qualification FSM States
class QualificationStates(StatesGroup):
    gdpr_consent = State()
    company_name = State()
    company_website = State()
    industry = State()
    employee_count = State()
    annual_revenue = State()
    support_payroll = State()
    pain_point = State()
    timeline = State()
    budget = State()
    contact_name = State()
    phone = State()
    email = State()
    other_contacts = State()


# Helper to write leads to a local file
def save_lead_locally(data: dict):
    filepath = "leads.txt"
    try:
        with open(filepath, "a", encoding="utf-8") as f:
            f.write(f"=== NEW LEAD ({datetime.now().strftime('%Y-%m-%d %H:%M:%S')}) ===\n")
            for key, value in data.items():
                f.write(f"{key}: {value}\n")
            f.write("=====================================\n\n")
        logger.info(f"Lead saved successfully to {filepath}")
    except Exception as e:
        logger.error(f"Error saving lead to file: {e}")


# Command /start handler
@router.message(Command("start"))
async def start_cmd(message: Message, state: FSMContext):
    await state.clear()
    
    # GDPR Consent keyboard
    builder = InlineKeyboardBuilder()
    builder.add(InlineKeyboardButton(text="✅ Согласен на обработку ПДн", callback_query_id="consent_yes", callback_data="consent_accept"))
    builder.add(InlineKeyboardButton(text="❌ Отказаться", callback_data="consent_decline"))
    
    welcome_text = (
        "👋 Приветствуем! Это бот-квалификатор AI-агентства Владимира Карпухина.\n\n"
        "Мы поможем подобрать лучшее решение по ИИ-автоматизации под ваши задачи.\n"
        "Прежде чем начать опрос, пожалуйста, подтвердите согласие на обработку "
        "персональных данных (мы собираем контактный телефон и email)."
    )
    
    await message.answer(welcome_text, reply_markup=builder.as_markup())
    await state.set_state(QualificationStates.gdpr_consent)


# GDPR Consent callbacks
@router.callback_query(QualificationStates.gdpr_consent, F.data == "consent_accept")
async def accept_consent(callback: CallbackQuery, state: FSMContext):
    await callback.message.edit_reply_markup(reply_markup=None) # remove buttons
    await callback.message.answer(
        "Спасибо за доверие! Переходим к опросу.\n\n"
        "👉 Вопрос 1: Введите название вашей компании:"
    )
    await state.set_state(QualificationStates.company_name)
    await callback.answer()


@router.callback_query(QualificationStates.gdpr_consent, F.data == "consent_decline")
async def decline_consent(callback: CallbackQuery, state: FSMContext):
    await callback.message.edit_reply_markup(reply_markup=None)
    await callback.message.answer(
        "К сожалению, без согласия на обработку персональных данных мы не сможем провести квалификацию.\n"
        "Если передумаете, просто введите команду /start"
    )
    await state.clear()
    await callback.answer()


# 1. Company Name
@router.message(QualificationStates.company_name)
async def process_company_name(message: Message, state: FSMContext):
    await state.update_data(company_name=message.text)
    await message.answer("👉 Вопрос 2: Введите ссылку на сайт компании (или напишите 'нет'):")
    await state.set_state(QualificationStates.company_website)


# 2. Company Website
@router.message(QualificationStates.company_website)
async def process_website(message: Message, state: FSMContext):
    await state.update_data(company_website=message.text)
    await message.answer("👉 Вопрос 3: Укажите сферу деятельности компании (нишу):")
    await state.set_state(QualificationStates.industry)


# 3. Industry
@router.message(QualificationStates.industry)
async def process_industry(message: Message, state: FSMContext):
    await state.update_data(industry=message.text)
    
    # Employee count choices
    builder = InlineKeyboardBuilder()
    builder.add(
        InlineKeyboardButton(text="1–10", callback_data="emp_1_10"),
        InlineKeyboardButton(text="11–50", callback_data="emp_11_50"),
        InlineKeyboardButton(text="51–200", callback_data="emp_51_200"),
        InlineKeyboardButton(text="200+", callback_data="emp_200_plus")
    )
    builder.adjust(2)
    
    await message.answer("👉 Вопрос 4: Сколько сотрудников работает в вашей компании?", reply_markup=builder.as_markup())
    await state.set_state(QualificationStates.employee_count)


# 4. Employee Count callback
@router.callback_query(QualificationStates.employee_count, F.data.startswith("emp_"))
async def process_employees(callback: CallbackQuery, state: FSMContext):
    choice = callback.data.replace("emp_", "").replace("_plus", "+").replace("_", "–")
    await state.update_data(employee_count=choice)
    await callback.message.edit_text(f"Количество сотрудников: {choice}")
    
    # Revenue choices
    builder = InlineKeyboardBuilder()
    builder.add(
        InlineKeyboardButton(text="до 10 млн ₽", callback_data="rev_under_10"),
        InlineKeyboardButton(text="10–50 млн ₽", callback_data="rev_10_50"),
        InlineKeyboardButton(text="50–200 млн ₽", callback_data="rev_50_200"),
        InlineKeyboardButton(text="200 млн+ ₽", callback_data="rev_above_200"),
        InlineKeyboardButton(text="не раскрываю", callback_data="rev_private")
    )
    builder.adjust(2)
    
    await callback.message.answer("👉 Вопрос 5: Какой годовой оборот компании?", reply_markup=builder.as_markup())
    await state.set_state(QualificationStates.annual_revenue)
    await callback.answer()


# 5. Annual Revenue callback
@router.callback_query(QualificationStates.annual_revenue, F.data.startswith("rev_"))
async def process_revenue(callback: CallbackQuery, state: FSMContext):
    rev_map = {
        "under_10": "до 10 млн ₽",
        "10_50": "10–50 млн ₽",
        "50_200": "50–200 млн ₽",
        "above_200": "200 млн+ ₽",
        "private": "не раскрываю"
    }
    key = callback.data.replace("rev_", "")
    choice = rev_map.get(key, key)
    await state.update_data(annual_revenue=choice)
    await callback.message.edit_text(f"Годовой оборот: {choice}")
    
    await callback.message.answer("👉 Вопрос 6: Сколько вы тратите в год на ФОТ (фонд оплаты труда) отдела поддержки или продаж?")
    await state.set_state(QualificationStates.support_payroll)
    await callback.answer()


# 6. Support Payroll spend
@router.message(QualificationStates.support_payroll)
async def process_payroll(message: Message, state: FSMContext):
    await state.update_data(support_payroll=message.text)
    await message.answer("👉 Вопрос 7: Какую задачу хотите решить / что болит в процессах компании?")
    await state.set_state(QualificationStates.pain_point)


# 7. Pain point
@router.message(QualificationStates.pain_point)
async def process_pain_point(message: Message, state: FSMContext):
    await state.update_data(pain_point=message.text)
    
    # Timeline choices
    builder = InlineKeyboardBuilder()
    builder.add(
        InlineKeyboardButton(text="уже сейчас", callback_data="time_now"),
        InlineKeyboardButton(text="в течение месяца", callback_data="time_month"),
        InlineKeyboardButton(text="1–3 месяца", callback_data="time_3months"),
        InlineKeyboardButton(text="просто смотрю", callback_data="time_looking")
    )
    builder.adjust(2)
    
    await message.answer("👉 Вопрос 8: Когда вы планируете запустить проект?", reply_markup=builder.as_markup())
    await state.set_state(QualificationStates.timeline)


# 8. Timeline callback
@router.callback_query(QualificationStates.timeline, F.data.startswith("time_"))
async def process_timeline(callback: CallbackQuery, state: FSMContext):
    time_map = {
        "now": "уже сейчас",
        "month": "в течение месяца",
        "3months": "1–3 месяца",
        "looking": "просто смотрю"
    }
    key = callback.data.replace("time_", "")
    choice = time_map.get(key, key)
    await state.update_data(timeline=choice)
    await callback.message.edit_text(f"Сроки запуска: {choice}")
    
    # Budget choices
    builder = InlineKeyboardBuilder()
    builder.add(
        InlineKeyboardButton(text="до 100к ₽", callback_data="bud_under_100k"),
        InlineKeyboardButton(text="100–300к ₽", callback_data="bud_100_300k"),
        InlineKeyboardButton(text="300к–1 млн ₽", callback_data="bud_300k_1m"),
        InlineKeyboardButton(text="1 млн+ ₽", callback_data="bud_above_1m"),
        InlineKeyboardButton(text="обсудим", callback_data="bud_discuss")
    )
    builder.adjust(2)
    
    await callback.message.answer("👉 Вопрос 9: Какой бюджет выделен на проект?", reply_markup=builder.as_markup())
    await state.set_state(QualificationStates.budget)
    await callback.answer()


# 9. Budget callback
@router.callback_query(QualificationStates.budget, F.data.startswith("bud_"))
async def process_budget(callback: CallbackQuery, state: FSMContext):
    bud_map = {
        "under_100k": "до 100к ₽",
        "100_300k": "100–300к ₽",
        "300k_1m": "300к–1 млн ₽",
        "above_1m": "1 млн+ ₽",
        "discuss": "обсудим"
    }
    key = callback.data.replace("bud_", "")
    choice = bud_map.get(key, key)
    await state.update_data(budget=choice)
    await callback.message.edit_text(f"Бюджет: {choice}")
    
    await callback.message.answer("👉 Вопрос 10: Укажите имя контактного лица:")
    await state.set_state(QualificationStates.contact_name)
    await callback.answer()


# 10. Contact Name
@router.message(QualificationStates.contact_name)
async def process_contact_name(message: Message, state: FSMContext):
    await state.update_data(contact_name=message.text)
    
    # Request phone button
    builder = ReplyKeyboardBuilder()
    builder.add(KeyboardButton(text="📱 Поделиться номером", request_contact=True))
    
    await message.answer(
        "👉 Вопрос 11: Введите ваш контактный телефон (или нажмите на кнопку ниже, чтобы отправить его автоматически):",
        reply_markup=builder.as_markup(resize_keyboard=True, one_time_keyboard=True)
    )
    await state.set_state(QualificationStates.phone)


# 11. Phone (Text or Contact)
@router.message(QualificationStates.phone)
async def process_phone(message: Message, state: FSMContext):
    if message.contact:
        phone_num = message.contact.phone_number
    else:
        phone_num = message.text
        
    await state.update_data(phone=phone_num)
    await message.answer("👉 Вопрос 12: Введите ваш контактный Email:", reply_markup=ReplyKeyboardRemove())
    await state.set_state(QualificationStates.email)


# 12. Email
@router.message(QualificationStates.email)
async def process_email(message: Message, state: FSMContext):
    await state.update_data(email=message.text)
    await message.answer("👉 Вопрос 13: Укажите другие контакты для быстрой связи (Telegram-юзернейм, WhatsApp или никнеймы):")
    await state.set_state(QualificationStates.other_contacts)


# 13. Other Contacts (Final State)
@router.message(QualificationStates.other_contacts)
async def process_final(message: Message, state: FSMContext):
    await state.update_data(other_contacts=message.text)
    
    # Get all collected data
    data = await state.get_data()
    
    # Save lead locally
    save_lead_locally(data)
    
    # Format submission card
    report = (
        "🛎️ <b>НОВАЯ ЗАЯВКА НА AI-АВТОМАТИЗАЦИЮ</b>\n\n"
        f"🏢 <b>Компания:</b> {data.get('company_name')}\n"
        f"🌐 <b>Сайт:</b> {data.get('company_website')}\n"
        f"📊 <b>Сфера деятельности:</b> {data.get('industry')}\n"
        f"👥 <b>Сотрудников:</b> {data.get('employee_count')}\n"
        f"💰 <b>Годовой оборот:</b> {data.get('annual_revenue')}\n"
        f"💸 <b>ФОТ поддержки:</b> {data.get('support_payroll')}\n"
        f"🔧 <b>Что болит/задача:</b> {data.get('pain_point')}\n"
        f"📅 <b>Сроки старта:</b> {data.get('timeline')}\n"
        f"💎 <b>Бюджет:</b> {data.get('budget')}\n\n"
        f"👤 <b>Контактное лицо:</b> {data.get('contact_name')}\n"
        f"📱 <b>Телефон:</b> {data.get('phone')}\n"
        f"✉️ <b>Email:</b> {data.get('email')}\n"
        f"💬 <b>Другие контакты:</b> {data.get('other_contacts')}\n"
    )
    
    # Try sending to administrator
    if config.BOT_TOKEN and config.ADMIN_CHAT_ID:
        try:
            bot = Bot(token=config.BOT_TOKEN)
            await bot.send_message(chat_id=config.ADMIN_CHAT_ID, text=report, parse_mode="HTML")
            logger.info("Report sent to admin chat successfully")
        except Exception as e:
            logger.error(f"Failed to send message to admin chat: {e}")
    else:
        logger.warning("BOT_TOKEN or ADMIN_CHAT_ID is missing. Lead logged locally instead of Telegram dispatch.")
        
    await message.answer(
        "✨ Спасибо за заполнение анкеты!\n\n"
        "Ваша заявка успешно зарегистрирована. Мы проанализируем ваши процессы и свяжемся с вами в течение рабочего дня."
    )
    
    await state.clear()


async def main():
    if not config.BOT_TOKEN:
        print("❌ Cannot start bot: BOT_TOKEN is empty. Set it in .env file.")
        return
        
    bot = Bot(token=config.BOT_TOKEN)
    dp = Dispatcher(storage=MemoryStorage())
    dp.include_router(router)
    
    print(f"🚀 Bot starting poll...")
    await dp.start_polling(bot)


if __name__ == "__main__":
    if sys.platform == 'win32':
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
    try:
        asyncio.run(main())
    except (KeyboardInterrupt, SystemExit):
        logger.info("Bot stopped")
