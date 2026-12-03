export type BillCategory =
  | 'Electricity'
  | 'Mobile'
  | 'DTH'
  | 'Broadband'
  | 'CreditCard';

export type BillStatus = 'Pending' | 'Overdue' | 'Paid';

export interface UpcomingBill {
  id: string;
  category: BillCategory;
  title: string;
  provider: string;
  accountNumber: string;
  dueDate: string;
  dueInDays: number;
  amount: number;
  status: BillStatus;
  lateFeeRisk: number;
  aiPatternNote?: string;
}

export interface BillHistoryItem {
  id: string;
  category: BillCategory;
  title: string;
  provider: string;
  paymentDate: string;
  amount: number;
  status: 'Paid';
  transactionId: string;
  paymentMethod: string;
}

export interface AiRecommendation {
  id: string;
  billId: string;
  category: BillCategory;
  headline: string;
  amount: number;
  subtext: string;
  patternInsight: string;
  urgency: 'high' | 'medium' | 'low';
}

export type NotificationType = 'due_reminder' | 'late_warning' | 'ai_recommendation';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  billId?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  relatedBills?: UpcomingBill[];
}
