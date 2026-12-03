import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_UPCOMING_BILLS,
} from '../../data/dummyData';
import {
  AiChatMessage,
  AppNotification,
  BillHistoryItem,
  UpcomingBill,
} from '../../types/bill.types';

interface BillsState {
  isOffline: boolean;
  paidBillIds: string[];
  recentPayments: BillHistoryItem[];
  notifications: AppNotification[];
  aiChatMessages: AiChatMessage[];
}

const initialState: BillsState = {
  isOffline: false,
  paidBillIds: [],
  recentPayments: [],
  notifications: INITIAL_NOTIFICATIONS,
  aiChatMessages: [
    {
      id: 'ai-welcome',
      sender: 'ai',
      text: 'Hi! I am your AI Bill Assistant. Ask me about your upcoming due dates, pending bills this month, or payment recommendations.',
      timestamp: 'Just now',
    },
  ],
};

const billsSlice = createSlice({
  name: 'bills',
  initialState,
  reducers: {
    toggleOfflineMode(state) {
      state.isOffline = !state.isOffline;
    },
    setOfflineMode(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },
    payBill(state, action: PayloadAction<UpcomingBill>) {
      const bill = action.payload;
      if (!state.paidBillIds.includes(bill.id)) {
        state.paidBillIds.push(bill.id);
        state.recentPayments.unshift({
          id: `paid-${bill.id}-${Date.now()}`,
          category: bill.category,
          title: bill.title,
          provider: bill.provider,
          paymentDate: 'Today',
          amount: bill.amount,
          status: 'Paid',
          transactionId: `TXN${Math.floor(100000 + Math.random() * 900000)}`,
          paymentMethod: 'UPI (Paytm)',
        });
      }
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      const notif = state.notifications.find(n => n.id === action.payload);
      if (notif) {
        notif.read = true;
      }
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach(n => {
        n.read = true;
      });
    },
    addUserMessage(state, action: PayloadAction<string>) {
      state.aiChatMessages.push({
        id: `user-${Date.now()}`,
        sender: 'user',
        text: action.payload,
        timestamp: 'Just now',
      });
    },
    addAiReply(
      state,
      action: PayloadAction<{ query: string; upcomingBills: UpcomingBill[] }>,
    ) {
      const { query, upcomingBills } = action.payload;
      const lower = query.toLowerCase();

      const activeBills = (
        upcomingBills.length > 0 ? upcomingBills : INITIAL_UPCOMING_BILLS
      ).filter(b => !state.paidBillIds.includes(b.id));

      let replyText = '';
      let relatedBills: UpcomingBill[] = [];

      if (lower.includes('electricity')) {
        const elec = activeBills.find(b => b.category === 'Electricity');
        if (elec) {
          replyText = `Your ${elec.title} (${
            elec.provider
          }) of ₹${elec.amount.toLocaleString('en-IN')} is due on ${
            elec.dueDate
          } (in ${elec.dueInDays} days). Paying now avoids a ₹${
            elec.lateFeeRisk
          } late fee.`;
          relatedBills = [elec];
        } else {
          replyText =
            'Great news! Your electricity bill is already paid for this month.';
        }
      } else if (
        lower.includes('pending') ||
        lower.includes('month') ||
        lower.includes('due')
      ) {
        if (activeBills.length === 0) {
          replyText = 'All your bills for this month are paid!';
        } else {
          const total = activeBills.reduce((sum, b) => sum + b.amount, 0);
          replyText = `You have ${
            activeBills.length
          } pending bills this month totaling ₹${total.toLocaleString(
            'en-IN',
          )}.`;
          relatedBills = activeBills;
        }
      } else {
        replyText = `You currently have ${
          activeBills.length
        } upcoming bills. Your most urgent bill is ${
          activeBills[0]?.title ?? 'none'
        } (${
          activeBills[0]
            ? `₹${activeBills[0].amount.toLocaleString('en-IN')}`
            : ''
        }).`;
        relatedBills = activeBills.slice(0, 2);
      }

      state.aiChatMessages.push({
        id: `ai-${Date.now() + 1}`,
        sender: 'ai',
        text: replyText,
        timestamp: 'Just now',
        relatedBills,
      });
    },
  },
});

export const {
  toggleOfflineMode,
  setOfflineMode,
  payBill,
  markNotificationRead,
  markAllNotificationsRead,
  addUserMessage,
  addAiReply,
} = billsSlice.actions;

export default billsSlice.reducer;
