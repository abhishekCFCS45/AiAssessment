import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CreditCard,
  Smartphone,
  Tv,
  Wifi,
  Zap,
} from 'lucide-react-native';
import { colors, radius } from '../../theme';
import { BillCategory } from '../../types/bill.types';

interface BillIconProps {
  category: BillCategory;
  size?: number;
}

const CATEGORY_CONFIG: Record<
  BillCategory,
  { color: string; bg: string; Icon: React.ComponentType<{ size?: number; color?: string }> }
> = {
  Electricity: { color: colors.electricity, bg: colors.electricityBg, Icon: Zap },
  Mobile: { color: colors.mobile, bg: colors.mobileBg, Icon: Smartphone },
  DTH: { color: colors.dth, bg: colors.dthBg, Icon: Tv },
  Broadband: { color: colors.broadband, bg: colors.broadbandBg, Icon: Wifi },
  CreditCard: { color: colors.creditCard, bg: colors.creditCardBg, Icon: CreditCard },
};

export const BillIcon: React.FC<BillIconProps> = React.memo(({ category, size = 20 }) => {
  const config = CATEGORY_CONFIG[category];
  const IconComponent = config.Icon;

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      <IconComponent size={size} color={config.color} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
