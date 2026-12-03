import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Check } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../theme';
import { UpcomingBill } from '../types/bill.types';

type RouteParams = {
  PaymentSuccess: {
    bill: UpcomingBill;
    transactionId: string;
  };
};

export const PaymentSuccessScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, 'PaymentSuccess'>>();
  const { bill, transactionId } = route.params;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <View style={styles.tickOuter}>
            <View style={styles.tickInner}>
              <Check size={44} color={colors.success} strokeWidth={3.5} />
            </View>
          </View>

          <Text style={[typography.h1, styles.title]}>Payment Successful!</Text>
          <Text style={[typography.amountLg, styles.amount]}>
            ₹{bill.amount.toLocaleString('en-IN')}
          </Text>
          <Text style={[typography.body, styles.subtitle]}>
            Paid to {bill.provider} ({bill.title})
          </Text>

          <View style={styles.receiptCard}>
            <View style={styles.receiptRow}>
              <Text style={[typography.caption, styles.receiptLabel]}>
                Transaction ID
              </Text>
              <Text style={[typography.mono, styles.receiptValue]}>
                {transactionId}
              </Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={[typography.caption, styles.receiptLabel]}>
                Payment Mode
              </Text>
              <Text style={[typography.bodyMedium, styles.receiptValue]}>
                BHIM UPI
              </Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={[typography.caption, styles.receiptLabel]}>
                Account
              </Text>
              <Text style={[typography.bodyMedium, styles.receiptValue]}>
                {bill.accountNumber}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.9}>
          <Text style={[typography.h3, styles.doneText]}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.success,
  },
  container: {
    flex: 1,
    backgroundColor: colors.success,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    justifyContent: 'space-between',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  tickInner: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: colors.textInverse,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.textInverse,
    marginBottom: spacing.sm,
  },
  amount: {
    color: colors.textInverse,
    fontSize: 36,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },
  receiptCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: radius.sm,
    padding: spacing.lg,
    gap: spacing.md,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  receiptValue: {
    color: colors.textInverse,
  },
  doneButton: {
    backgroundColor: colors.textInverse,
    paddingVertical: 15,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  doneText: {
    color: colors.success,
    fontWeight: '700',
  },
});
