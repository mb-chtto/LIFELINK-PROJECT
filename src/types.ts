export type Language = 'en' | 'hi';

export type PageId =
  | 'home'
  | 'awareness'
  | 'organs'
  | 'myths'
  | 'process'
  | 'faqs'
  | 'resources'
  | 'quiz'
  | 'contact';

export interface LocalizedText {
  en: string;
  hi: string;
}

export type OrganCategory = 'organ' | 'tissue';

export interface OrganInfo {
  id: string;
  category: OrganCategory;
  name: LocalizedText;
  donationType: LocalizedText;
  basicFunction: LocalizedText;
  howDonationHelps: LocalizedText;
  relevantInfo: LocalizedText;
  bodyX: number;
  bodyY: number;
  accentColor: string;
}

export interface MythFactItem {
  id: string;
  category: 'medical' | 'legal' | 'eligibility' | 'social';
  image: string;
  imageAlt: LocalizedText;
  myth: LocalizedText;
  fact: LocalizedText;
  explanation: LocalizedText;
  sourceRef: LocalizedText;
}

export interface FaqItem {
  id: string;
  category: 'basics' | 'eligibility' | 'process' | 'legal';
  question: LocalizedText;
  answer: LocalizedText;
  reference?: LocalizedText;
}

export interface ProcessStepItem {
  stepNumber: number;
  title: LocalizedText;
  description: LocalizedText;
  keyTakeaway: LocalizedText;
}

export interface QuizQuestionItem {
  id: number;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GlossaryTerm {
  term: LocalizedText;
  definition: LocalizedText;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  submittedAt: string;
}
