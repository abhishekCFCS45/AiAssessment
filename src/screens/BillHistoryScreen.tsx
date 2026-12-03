import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SlidersHorizontal, X } from 'lucide-react-native';
import { useSelector } from 'react-redux';
import {
  BillHistoryRow,
  HISTORY_ROW_HEIGHT,
} from '../components/bills/BillHistoryRow';
import { HeaderBar } from '../components/common/HeaderBar';
import { OfflineBanner } from '../components/common/OfflineBanner';
import { useBillHistory } from '../hooks/useBills';
import { RootStackParamList } from '../navigation/AppNavigator';
import { RootState } from '../store';
import { colors, radius, spacing, typography } from '../theme';
import { BillCategory, BillHistoryItem } from '../types/bill.types';

const FILTER_CATEGORIES: Array<{ label: string; value: BillCategory }> = [
  { label: 'Electricity', value: 'Electricity' },
  { label: 'Mobile', value: 'Mobile' },
  { label: 'DTH', value: 'DTH' },
  { label: 'Broadband', value: 'Broadband' },
  { label: 'Credit Card', value: 'CreditCard' },
];

export const BillHistoryScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedCategories, setSelectedCategories] = useState<BillCategory[]>(
    [],
  );
  const [filterVisible, setFilterVisible] = useState(false);

  const isOffline = useSelector((state: RootState) => state.bills.isOffline);
  const recentPayments = useSelector(
    (state: RootState) => state.bills.recentPayments,
  );

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useBillHistory(25);

  const historyItems = useMemo(() => {
    const paged = data?.pages.flatMap(page => page.items) ?? [];
    const combined = [...recentPayments, ...paged];
    if (selectedCategories.length === 0) {
      return combined;
    }
    return combined.filter(item => selectedCategories.includes(item.category));
  }, [data, recentPayments, selectedCategories]);

  const totalCount =
    selectedCategories.length > 0
      ? historyItems.length
      : data?.pages[0]?.totalCount ?? historyItems.length;

  const toggleCategory = (category: BillCategory) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category],
    );
  };

  const renderItem: ListRenderItem<BillHistoryItem> = useCallback(
    ({ item }) => (
      <BillHistoryRow
        item={item}
        onPress={() =>
          navigation.navigate('ReminderDetails', {
            bill: {
              id: item.id,
              category: item.category,
              title: item.title,
              provider: item.provider,
              accountNumber: item.transactionId,
              dueDate: item.paymentDate,
              dueInDays: 0,
              amount: item.amount,
              status: 'Paid',
              lateFeeRisk: 0,
            },
          })
        }
      />
    ),
    [navigation],
  );

  const getItemLayout = useCallback(
    (_data: ArrayLike<BillHistoryItem> | null | undefined, index: number) => ({
      length: HISTORY_ROW_HEIGHT,
      offset: HISTORY_ROW_HEIGHT * index,
      index,
    }),
    [],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        title="Bill History"
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            style={styles.filterIconBtn}
            onPress={() => setFilterVisible(true)}
            activeOpacity={0.8}
            accessibilityLabel="Filter bill history">
            <SlidersHorizontal size={18} color={colors.textInverse} />
            {selectedCategories.length > 0 ? (
              <View style={styles.filterBadge}>
                <Text style={[typography.small, styles.filterBadgeText]}>
                  {selectedCategories.length}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        }
      />

      {isOffline ? <OfflineBanner /> : null}

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[typography.body, styles.loadingText]}>
            Loading payment history...
          </Text>
        </View>
      ) : (
        <FlatList
          data={historyItems}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          contentContainerStyle={styles.listContent}
          initialNumToRender={12}
          maxToRenderPerBatch={15}
          windowSize={7}
          removeClippedSubviews
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.4}
          ListHeaderComponent={
            <View style={styles.summaryBar}>
              <Text style={[typography.bodyMedium, styles.summaryTitle]}>
                Recent Transactions
              </Text>
              <View style={styles.countPill}>
                <Text style={[typography.small, styles.countText]}>
                  {totalCount} Records
                </Text>
              </View>
            </View>
          }
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={[typography.caption, styles.footerText]}>
                  Loading more records...
                </Text>
              </View>
            ) : undefined
          }
        />
      )}

      <Modal
        visible={filterVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={[typography.h3, styles.modalTitle]}>
                Filter by Category
              </Text>
              <TouchableOpacity onPress={() => setFilterVisible(false)}>
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.chipsWrap}>
              {FILTER_CATEGORIES.map(cat => {
                const active = selectedCategories.includes(cat.value);
                return (
                  <TouchableOpacity
                    key={cat.value}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggleCategory(cat.value)}
                    activeOpacity={0.8}>
                    <Text
                      style={[
                        typography.caption,
                        styles.chipText,
                        active && styles.chipTextActive,
                      ]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.clearBtn}
                onPress={() => setSelectedCategories([])}>
                <Text style={[typography.bodyMedium, styles.clearText]}>
                  Clear All
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyBtn}
                onPress={() => setFilterVisible(false)}>
                <Text style={[typography.bodyMedium, styles.applyText]}>
                  Apply ({selectedCategories.length})
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  filterIconBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.navyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    color: colors.textInverse,
    fontSize: 10,
    fontWeight: '700',
  },
  listContent: {
    padding: spacing.lg,
    backgroundColor: colors.background,
    flexGrow: 1,
  },
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryTitle: {
    color: colors.textPrimary,
  },
  countPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 9999,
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
  },
  loadingText: {
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  footerLoader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  footerText: {
    color: colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: colors.textPrimary,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  clearBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  clearText: {
    color: colors.textSecondary,
  },
  applyBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  applyText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
});
