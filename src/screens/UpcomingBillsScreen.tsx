import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { AiAssistantModal } from '../components/assistant/AiAssistantModal';
import { AiRecommendationCard } from '../components/bills/AiRecommendationCard';
import { BillCard } from '../components/bills/BillCard';
import { HeaderBar } from '../components/common/HeaderBar';
import { OfflineBanner } from '../components/common/OfflineBanner';
import { useAiRecommendation, useUpcomingBills } from '../hooks/useBills';
import { RootStackParamList } from '../navigation/AppNavigator';
import { RootState } from '../store';
import { payBill } from '../store/slices/billsSlice';
import { colors, radius, spacing, typography } from '../theme';
import { UpcomingBill } from '../types/bill.types';

export const UpcomingBillsScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch();
  const [assistantVisible, setAssistantVisible] = useState(false);

  const isOffline = useSelector((state: RootState) => state.bills.isOffline);
  const paidBillIds = useSelector((state: RootState) => state.bills.paidBillIds);

  const {
    data: bills = [],
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useUpcomingBills();

  const { data: recommendation } = useAiRecommendation();

  const mergedBills = useMemo(
    () =>
      bills.map(bill =>
        paidBillIds.includes(bill.id) ? { ...bill, status: 'Paid' as const } : bill,
      ),
    [bills, paidBillIds],
  );

  const recommendedBill = useMemo(
    () => mergedBills.find(b => b.id === recommendation?.billId),
    [mergedBills, recommendation],
  );

  const handleOneClickPay = (bill: UpcomingBill) => {
    if (bill.status === 'Paid') {
      return;
    }
    dispatch(payBill(bill));
    const transactionId = `TXN${Math.floor(100000 + Math.random() * 900000)}`;
    navigation.navigate('PaymentSuccess', { bill, transactionId });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        title="Smart Bill Reminders"
        subtitle="Smart due date & bill alerts"
        onOpenAiAssistant={() => setAssistantVisible(true)}
        showOfflineToggle
      />

      {isOffline ? <OfflineBanner /> : null}

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[typography.body, styles.loadingText]}>
            Loading your upcoming bills...
          </Text>
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={[typography.h3, styles.errorTitle]}>
            Unable to load bills
          </Text>
          <Text style={[typography.body, styles.errorText]}>
            {error instanceof Error ? error.message : 'Please try again.'}
          </Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}>
            <Text style={[typography.bodyMedium, styles.retryText]}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={mergedBills}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={() => {
                refetch();
              }}
              tintColor={colors.primary}
            />
          }
          ListHeaderComponent={
            <View>
              {recommendation && recommendedBill && recommendedBill.status !== 'Paid' ? (
                <AiRecommendationCard
                  recommendation={recommendation}
                  onPayNow={() => handleOneClickPay(recommendedBill)}
                  onPressDetails={() =>
                    navigation.navigate('ReminderDetails', {
                      bill: recommendedBill,
                    })
                  }
                />
              ) : null}

              <View style={styles.sectionHeader}>
                <View>
                  <Text style={[typography.h2, styles.sectionTitle]}>
                    Upcoming Bills
                  </Text>
                  <Text style={[typography.caption, styles.sectionSubtitle]}>
                    Tap any bill to view details or pay instantly
                  </Text>
                </View>
                <View style={styles.countPill}>
                  <Text style={[typography.caption, styles.countText]}>
                    {mergedBills.filter(b => b.status !== 'Paid').length} Pending
                  </Text>
                </View>
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <BillCard
              bill={item}
              onPress={() =>
                navigation.navigate('ReminderDetails', { bill: item })
              }
              onPayNow={() => handleOneClickPay(item)}
            />
          )}
        />
      )}

      <AiAssistantModal
        visible={assistantVisible}
        onClose={() => setAssistantVisible(false)}
        upcomingBills={mergedBills}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  listContent: {
    padding: spacing.lg,
    backgroundColor: colors.background,
    flexGrow: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    color: colors.textMuted,
    marginTop: 2,
  },
  countPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  countText: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  center: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  loadingText: {
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  errorTitle: {
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  errorText: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  retryBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  retryText: {
    color: colors.textInverse,
  },
});
