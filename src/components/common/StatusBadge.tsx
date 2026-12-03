import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { BillStatus } from '../../types/bill.types';

interface StatusBadgeProps {
  status: BillStatus;
}

const STATUS_STYLES: Record<BillStatus, { bg: string; text: string }> = {
  Pending: { bg: colors.warningBg, text: colors.warning },
  Overdue: { bg: colors.dangerBg, text: colors.danger },
  Paid: { bg: colors.successBg, text: colors.success },
};

export const StatusBadge: React.FC<StatusBadgeProps> = React.memo(({ status }) => {
  const palette = STATUS_STYLES[status];

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[typography.small, styles.text, { color: palette.text }]}>
        {status}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    minWidth: 74,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
