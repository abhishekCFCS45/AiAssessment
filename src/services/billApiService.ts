import {
  DUMMY_BILL_HISTORY,
  INITIAL_AI_RECOMMENDATION,
  INITIAL_UPCOMING_BILLS,
} from '../data/dummyData';
import {
  AiRecommendation,
  BillHistoryItem,
  UpcomingBill,
} from '../types/bill.types';
import { storageService } from './storageService';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface PaginatedHistoryResponse {
  items: BillHistoryItem[];
  nextPage: number | null;
  totalCount: number;
}

/**
 * Simulates backend Bill Management APIs & AI Recommendation Service
 * using static dummyData with AsyncStorage offline fallback.
 */
export const billApiService = {
  async fetchUpcomingBills(isOffline: boolean): Promise<UpcomingBill[]> {
    if (isOffline) {
      const cached = await storageService.getUpcomingBills();
      if (cached) {
        return cached;
      }
      throw new Error('Offline: No cached upcoming bills available.');
    }

    await delay(350);
    await storageService.saveUpcomingBills(INITIAL_UPCOMING_BILLS);
    return INITIAL_UPCOMING_BILLS;
  },

  async fetchAiRecommendation(isOffline: boolean): Promise<AiRecommendation> {
    if (isOffline) {
      const cached = await storageService.getAiRecommendation();
      if (cached) {
        return cached;
      }
      return INITIAL_AI_RECOMMENDATION;
    }

    await delay(250);
    await storageService.saveAiRecommendation(INITIAL_AI_RECOMMENDATION);
    return INITIAL_AI_RECOMMENDATION;
  },

  async fetchBillHistoryPage(
    page: number,
    pageSize: number,
    isOffline: boolean,
  ): Promise<PaginatedHistoryResponse> {
    if (isOffline) {
      const cached = await storageService.getBillHistory();
      if (cached) {
        return {
          items: cached,
          nextPage: null,
          totalCount: cached.length,
        };
      }
      throw new Error('Offline: No cached bill history available.');
    }

    await delay(300);
    const start = page * pageSize;
    const end = start + pageSize;
    const items = DUMMY_BILL_HISTORY.slice(start, end);
    const hasMore = end < DUMMY_BILL_HISTORY.length;

    if (page === 0) {
      await storageService.saveBillHistory(items);
    }

    return {
      items,
      nextPage: hasMore ? page + 1 : null,
      totalCount: DUMMY_BILL_HISTORY.length,
    };
  },
};
