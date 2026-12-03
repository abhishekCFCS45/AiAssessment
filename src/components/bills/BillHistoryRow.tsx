import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { BillHistoryItem } from '../../types/bill.types';
import { BillIcon } from '../common/BillIcon';
import { StatusBadge } from '../common/StatusBadge';

export const HISTORY_ROW_HEIGHT = 92;

interface BillHistoryRowProps {
  item: BillHistoryItem;
  onPress: () => void;
}

export const BillHistoryRow: React.FC<BillHistoryRowProps> = React.memo(
  ({ item, onPress }) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.85}>
    <BillIcon category={item.category} size={18} />

    <View style={styles.center}>
      <Text style={[typography.bodyMedium, styles.title]} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={[typography.caption, styles.provider]} numberOfLines={1}>
        {item.provider} • {item.paymentMethod}
      </Text>
      <Text style={[typography.mono, styles.meta]} numberOfLines={1}>
        {item.paymentDate} • {item.transactionId}
      </Text>
    </View>

    <View style={styles.right}>
      <Text style={[typography.amountMd, styles.amount]}>
        ₹{item.amount.toLocaleString('en-IN')}
      </Text>
      <StatusBadge status={item.status} />
    </View>
  </TouchableOpacity>
  ),
);

const styles = StyleSheet.create({
  row: {
    height: HISTORY_ROW_HEIGHT - 10,
    marginBottom: 10,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    gap: spacing.md,
  },
  center: {
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
  },
  provider: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  meta: {
    color: colors.textMuted,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
    gap: 5,
  },
  amount: {
    color: colors.navy,
  },
});
