export interface B2BQuestion {
  id: number;
  question: string;
  type: "select" | "text";
  options?: string[];
  placeholder?: string;
}

export interface NodeConcept {
  name: string;
  type: "trigger" | "action" | "ai" | string;
  role: string;
}

export interface QualificationResult {
  feasibility: string;
  estimatedHoursSaved: number;
  estimatedCost: string;
  workflowTitle: string;
  workflowDescription: string;
  nodes: NodeConcept[];
  consultationFocus: string;
  isViable: boolean;
}

export interface LeadAnswer {
  question: string;
  answer: string;
}
