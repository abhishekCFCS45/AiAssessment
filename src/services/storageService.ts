import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AiRecommendation,
  BillHistoryItem,
  UpcomingBill,
} from '../types/bill.types';

const KEYS = {
  UPCOMING_BILLS: '@bill_reminder/upcoming_bills',
  BILL_HISTORY: '@bill_reminder/bill_history',
  AI_RECOMMENDATION: '@bill_reminder/ai_recommendation',
  LAST_SYNCED: '@bill_reminder/last_synced',
} as const;

export const storageService = {
  async saveUpcomingBills(bills: UpcomingBill[]): Promise<void> {
    await AsyncStorage.setItem(KEYS.UPCOMING_BILLS, JSON.stringify(bills));
    await AsyncStorage.setItem(KEYS.LAST_SYNCED, new Date().toISOString());
  },

  async getUpcomingBills(): Promise<UpcomingBill[] | null> {
    const raw = await AsyncStorage.getItem(KEYS.UPCOMING_BILLS);
    return raw ? (JSON.parse(raw) as UpcomingBill[]) : null;
  },

  async saveBillHistory(history: BillHistoryItem[]): Promise<void> {
    // Store recent 50 records for fast offline access
    const recent = history.slice(0, 50);
    await AsyncStorage.setItem(KEYS.BILL_HISTORY, JSON.stringify(recent));
  },

  async getBillHistory(): Promise<BillHistoryItem[] | null> {
    const raw = await AsyncStorage.getItem(KEYS.BILL_HISTORY);
    return raw ? (JSON.parse(raw) as BillHistoryItem[]) : null;
  },

  async saveAiRecommendation(rec: AiRecommendation): Promise<void> {
    await AsyncStorage.setItem(KEYS.AI_RECOMMENDATION, JSON.stringify(rec));
  },

  async getAiRecommendation(): Promise<AiRecommendation | null> {
    const raw = await AsyncStorage.getItem(KEYS.AI_RECOMMENDATION);
    return raw ? (JSON.parse(raw) as AiRecommendation) : null;
  },

  async getLastSynced(): Promise<string | null> {
    return AsyncStorage.getItem(KEYS.LAST_SYNCED);
  },
};
