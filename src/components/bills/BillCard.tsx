import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Calendar, ChevronRight } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { UpcomingBill } from '../../types/bill.types';
import { BillIcon } from '../common/BillIcon';
import { StatusBadge } from '../common/StatusBadge';

interface BillCardProps {
  bill: UpcomingBill;
  onPress: () => void;
  onPayNow: () => void;
}

export const BillCard: React.FC<BillCardProps> = React.memo(
  ({ bill, onPress, onPayNow }) => {
    const isPaid = bill.status === 'Paid';
    const isOverdue = bill.status === 'Overdue';

    return (
      <TouchableOpacity
        style={[
          styles.card,
          isOverdue && styles.overdueCard,
          isPaid && styles.paidCard,
        ]}
        onPress={onPress}
        activeOpacity={0.88}>
        <View style={styles.topRow}>
          <BillIcon category={bill.category} />

          <View style={styles.info}>
            <View style={styles.titleRow}>
              <Text style={[typography.h3, styles.title]} numberOfLines={1}>
                {bill.title}
              </Text>
              <StatusBadge status={bill.status} />
            </View>
            <Text style={[typography.caption, styles.provider]} numberOfLines={1}>
              {bill.provider} • {bill.accountNumber}
            </Text>
          </View>

          <ChevronRight size={18} color={colors.textMuted} />
        </View>

        <View style={styles.divider} />

        <View style={styles.bottomRow}>
          <View style={styles.duePill}>
            <Calendar size={13} color={isOverdue ? colors.danger : colors.navy} />
            <Text
              style={[
                typography.caption,
                styles.dueText,
                isOverdue && styles.overdueText,
              ]}>
              Due {bill.dueDate}
            </Text>
          </View>

          <View style={styles.rightActions}>
            <Text style={[typography.amountMd, styles.amount]}>
              ₹{bill.amount.toLocaleString('en-IN')}
            </Text>

            <TouchableOpacity
              style={[styles.payBtn, isPaid && styles.paidBtn]}
              onPress={onPayNow}
              disabled={isPaid}
              activeOpacity={0.85}>
              <Text
                style={[
                  typography.caption,
                  styles.payBtnText,
                  isPaid && styles.paidBtnText,
                ]}>
                {isPaid ? 'Paid' : 'Pay Now'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  overdueCard: {
    borderColor: '#FECACA',
  },
  paidCard: {
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    flex: 1,
  },
  provider: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.md,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  duePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.sm,
    gap: 5,
  },
  dueText: {
    color: colors.navy,
    fontWeight: '600',
  },
  overdueText: {
    color: colors.danger,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  amount: {
    color: colors.textPrimary,
  },
  payBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 9,
    borderRadius: radius.full,
  },
  paidBtn: {
    backgroundColor: colors.successBg,
  },
  payBtnText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
  paidBtnText: {
    color: colors.success,
  },
});
