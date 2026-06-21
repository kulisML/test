import os
from dotenv import load_dotenv

# Load .env file if it exists
load_dotenv()

BOT_TOKEN = os.getenv("BOT_TOKEN", "")
ADMIN_CHAT_ID = os.getenv("ADMIN_CHAT_ID", "")

if not BOT_TOKEN:
    print("⚠️ WARNING: BOT_TOKEN is not set in environment or .env file.")
if not ADMIN_CHAT_ID:
    print("⚠️ WARNING: ADMIN_CHAT_ID is not set. Lead submissions will only be logged to console/files.")
