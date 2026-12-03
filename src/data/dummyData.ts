import {
  AiRecommendation,
  AppNotification,
  BillCategory,
  BillHistoryItem,
  UpcomingBill,
} from '../types/bill.types';

const formatUpcomingDate = (offsetDays: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  return `${day} ${month}`;
};

export const INITIAL_UPCOMING_BILLS: UpcomingBill[] = [
  {
    id: 'bill-elec-1',
    category: 'Electricity',
    title: 'Electricity Bill',
    provider: 'Tata Power',
    accountNumber: 'TP-98234102',
    dueDate: formatUpcomingDate(3),
    dueInDays: 3,
    amount: 1850,
    status: 'Pending',
    lateFeeRisk: 150,
    aiPatternNote:
      'You usually pay your electricity bill between the 5th and 8th of every month.',
  },
  {
    id: 'bill-mob-1',
    category: 'Mobile',
    title: 'Mobile Recharge',
    provider: 'Jio Postpaid',
    accountNumber: '+91 98765 43210',
    dueDate: formatUpcomingDate(5),
    dueInDays: 5,
    amount: 799,
    status: 'Pending',
    lateFeeRisk: 50,
    aiPatternNote: 'Recurring monthly plan renewal detected.',
  },
  {
    id: 'bill-dth-1',
    category: 'DTH',
    title: 'DTH Bill',
    provider: 'Tata Play',
    accountNumber: 'SUB-10293847',
    dueDate: formatUpcomingDate(-1),
    dueInDays: -1,
    amount: 450,
    status: 'Overdue',
    lateFeeRisk: 75,
    aiPatternNote:
      'Pack expires soon. Pay immediately to avoid channel interruption.',
  },
  {
    id: 'bill-bb-1',
    category: 'Broadband',
    title: 'Broadband Bill',
    provider: 'Airtel Xstream Fiber',
    accountNumber: 'DSL-44920183',
    dueDate: formatUpcomingDate(11),
    dueInDays: 11,
    amount: 1179,
    status: 'Pending',
    lateFeeRisk: 100,
    aiPatternNote: 'Consistent on-time payments for the last 6 months.',
  },
  {
    id: 'bill-cc-1',
    category: 'CreditCard',
    title: 'Credit Card Bill',
    provider: 'HDFC Regalia',
    accountNumber: 'XXXX 4829',
    dueDate: formatUpcomingDate(8),
    dueInDays: 8,
    amount: 14250,
    status: 'Pending',
    lateFeeRisk: 750,
    aiPatternNote:
      'High late-fee risk. Paying full amount saves interest charges.',
  },
];

export const INITIAL_AI_RECOMMENDATION: AiRecommendation = {
  id: 'ai-rec-1',
  billId: 'bill-elec-1',
  category: 'Electricity',
  headline: 'Electricity Bill Due in 3 Days',
  amount: 1850,
  subtext: 'Pay Now to avoid late fees.',
  patternInsight:
    'AI Insight: You pay your electricity bill every month between 5th and 8th. Due date is approaching.',
  urgency: 'high',
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    type: 'ai_recommendation',
    title: 'AI Smart Reminder',
    message:
      'Electricity Bill Due in 3 Days (₹1,850). Pay Now to avoid ₹150 late fees.',
    timestamp: '10 mins ago',
    read: false,
    billId: 'bill-elec-1',
  },
  {
    id: 'notif-2',
    type: 'late_warning',
    title: 'Late Payment Warning',
    message:
      'DTH Bill (₹450) was due on 06 Aug. Pay now to avoid service interruption.',
    timestamp: '2 hours ago',
    read: false,
    billId: 'bill-dth-1',
  },
  {
    id: 'notif-3',
    type: 'due_reminder',
    title: 'Upcoming Mobile Recharge',
    message: 'Jio Postpaid bill of ₹799 is due on 12 Aug.',
    timestamp: 'Yesterday',
    read: true,
    billId: 'bill-mob-1',
  },
  {
    id: 'notif-4',
    type: 'ai_recommendation',
    title: 'Credit Card Tip',
    message: 'HDFC Regalia bill (₹14,250) due on 15 Aug. Avoid ₹750 late fee.',
    timestamp: '2 days ago',
    read: true,
    billId: 'bill-cc-1',
  },
];

const CATEGORIES: Array<{
  category: BillCategory;
  title: string;
  provider: string;
  baseAmount: number;
}> = [
  {
    category: 'Electricity',
    title: 'Electricity Bill',
    provider: 'Tata Power',
    baseAmount: 1850,
  },
  {
    category: 'Mobile',
    title: 'Mobile Recharge',
    provider: 'Jio Postpaid',
    baseAmount: 799,
  },
  {
    category: 'DTH',
    title: 'DTH Bill',
    provider: 'Tata Play',
    baseAmount: 450,
  },
  {
    category: 'Broadband',
    title: 'Broadband Bill',
    provider: 'Airtel Xstream',
    baseAmount: 1179,
  },
  {
    category: 'CreditCard',
    title: 'Credit Card Bill',
    provider: 'HDFC Regalia',
    baseAmount: 12400,
  },
];

const PAYMENT_METHODS = [
  'UPI (Paytm)',
  'UPI Lite',
  'Debit Card',
  'Net Banking',
];

/**
 * Generates 520+ bill history records to simulate the production scenario
 * where users have 500+ bill records, demonstrating FlatList + pagination performance.
 */
export function generateDummyBillHistory(count = 520): BillHistoryItem[] {
  const items: BillHistoryItem[] = [];
  const months = [
    'Jul',
    'Jun',
    'May',
    'Apr',
    'Mar',
    'Feb',
    'Jan',
    'Dec',
    'Nov',
    'Oct',
    'Sep',
    'Aug',
  ];

  for (let i = 0; i < count; i++) {
    const template = CATEGORIES[i % CATEGORIES.length];
    const day = ((i * 3) % 28) + 1;
    const month = months[Math.floor(i / 10) % months.length];
    const year = 2026 - Math.floor(i / 120);
    const variance = ((i % 7) - 3) * 45;

    items.push({
      id: `hist-${i + 1}`,
      category: template.category,
      title: template.title,
      provider: template.provider,
      paymentDate: `${String(day).padStart(2, '0')} ${month} ${year}`,
      amount: Math.max(199, template.baseAmount + variance),
      status: 'Paid',
      transactionId: `TXN${900000 + i}`,
      paymentMethod: PAYMENT_METHODS[i % PAYMENT_METHODS.length],
    });
  }

  return items;
}

export const DUMMY_BILL_HISTORY: BillHistoryItem[] =
  generateDummyBillHistory(520);
