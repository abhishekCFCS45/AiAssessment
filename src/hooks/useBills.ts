import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { billApiService } from '../services/billApiService';
import { RootState } from '../store';

export const useUpcomingBills = () => {
  const isOffline = useSelector((state: RootState) => state.bills.isOffline);

  return useQuery({
    queryKey: ['upcomingBills', isOffline],
    queryFn: () => billApiService.fetchUpcomingBills(isOffline),
    staleTime: 1000 * 60 * 5, // 5 minutes: prevents re-fetching on every tab switch
    gcTime: 1000 * 60 * 30,
  });
};

export const useAiRecommendation = () => {
  const isOffline = useSelector((state: RootState) => state.bills.isOffline);

  return useQuery({
    queryKey: ['aiRecommendation', isOffline],
    queryFn: () => billApiService.fetchAiRecommendation(isOffline),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });
};

export const useBillHistory = (pageSize = 25) => {
  const isOffline = useSelector((state: RootState) => state.bills.isOffline);

  return useInfiniteQuery({
    queryKey: ['billHistory', isOffline],
    queryFn: ({ pageParam = 0 }) =>
      billApiService.fetchBillHistoryPage(pageParam, pageSize, isOffline),
    initialPageParam: 0,
    getNextPageParam: lastPage => lastPage.nextPage,
    staleTime: 1000 * 60 * 10, // Cache history for 10 minutes
    gcTime: 1000 * 60 * 60,
  });
};
