import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { BillIcon } from '../components/common/BillIcon';
import { StatusBadge } from '../components/common/StatusBadge';
import { RootStackParamList } from '../navigation/AppNavigator';
import { RootState } from '../store';
import { payBill } from '../store/slices/billsSlice';
import { colors, radius, spacing, typography } from '../theme';
import { UpcomingBill } from '../types/bill.types';

type RouteParams = {
  ReminderDetails: { bill: UpcomingBill };
};

export const ReminderDetailsScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RouteParams, 'ReminderDetails'>>();
  const dispatch = useDispatch();

  const { bill } = route.params;
  const paidBillIds = useSelector((state: RootState) => state.bills.paidBillIds);
  const isPaid = bill.status === 'Paid' || paidBillIds.includes(bill.id);
  const currentStatus = isPaid ? 'Paid' : bill.status;

  const handlePayNow = () => {
    if (isPaid) {
      return;
    }
    dispatch(payBill(bill));
    const transactionId = `TXN${Math.floor(100000 + Math.random() * 900000)}`;
    navigation.navigate('PaymentSuccess', { bill, transactionId });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.8}>
          <ArrowLeft size={22} color={colors.textInverse} />
        </TouchableOpacity>
        <Text style={[typography.h2, styles.headerTitle]}>Bill Details</Text>
        <View style={styles.placeholder} />
      </View>
      <View style={styles.accentStrip} />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <View style={styles.topRow}>
            <BillIcon category={bill.category} size={24} />
            <View style={styles.titleBlock}>
              <Text style={[typography.h2, styles.title]}>{bill.title}</Text>
              <Text style={[typography.caption, styles.provider]}>
                {bill.provider}
              </Text>
            </View>
            <StatusBadge status={currentStatus} />
          </View>

          <View style={styles.amountBox}>
            <Text style={[typography.small, styles.amountLabel]}>
              AMOUNT PAYABLE
            </Text>
            <Text style={[typography.amountLg, styles.amountValue]}>
              ₹{bill.amount.toLocaleString('en-IN')}
            </Text>
            <View style={styles.duePill}>
              <Calendar size={13} color={colors.navy} />
              <Text style={[typography.caption, styles.dueText]}>
                Due on {bill.dueDate}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsCard}>
          <Text style={[typography.bodyMedium, styles.sectionHeading]}>
            Bill Summary
          </Text>

          <View style={styles.detailRow}>
            <Text style={[typography.body, styles.detailLabel]}>Biller</Text>
            <Text style={[typography.bodyMedium, styles.detailValue]}>
              {bill.provider}
            </Text>
          </View>
          <View style={styles.rowDivider} />

          <View style={styles.detailRow}>
            <Text style={[typography.body, styles.detailLabel]}>
              Consumer / Account
            </Text>
            <Text style={[typography.mono, styles.detailValue]}>
              {bill.accountNumber}
            </Text>
          </View>
          <View style={styles.rowDivider} />

          <View style={styles.detailRow}>
            <Text style={[typography.body, styles.detailLabel]}>Due Date</Text>
            <Text style={[typography.bodyMedium, styles.detailValue]}>
              {bill.dueDate}
            </Text>
          </View>
          <View style={styles.rowDivider} />

          <View style={styles.detailRow}>
            <Text style={[typography.body, styles.detailLabel]}>
              Late Fee Risk
            </Text>
            <Text
              style={[
                typography.bodyMedium,
                isPaid ? styles.detailValue : styles.riskValue,
              ]}>
              {isPaid ? '₹0' : `₹${bill.lateFeeRisk}`}
            </Text>
          </View>
        </View>

        {bill.aiPatternNote ? (
          <View style={styles.aiCard}>
            <View style={styles.cardHeader}>
              <View style={styles.aiIconBox}>
                <Sparkles size={15} color={colors.primary} />
              </View>
              <Text style={[typography.bodyMedium, styles.aiTitle]}>
                AI Pattern Insight
              </Text>
            </View>
            <Text style={[typography.body, styles.aiText]}>
              {bill.aiPatternNote}
            </Text>
          </View>
        ) : null}

        {!isPaid ? (
          <View style={styles.warningCard}>
            <View style={styles.cardHeader}>
              <View style={styles.warnIconBox}>
                <AlertTriangle size={15} color={colors.danger} />
              </View>
              <Text style={[typography.bodyMedium, styles.warningTitle]}>
                Late Payment Warning
              </Text>
            </View>
            <Text style={[typography.body, styles.warningText]}>
              Paying after {bill.dueDate} may incur a late fee of ₹
              {bill.lateFeeRisk}.
            </Text>
          </View>
        ) : (
          <View style={styles.paidCard}>
            <CheckCircle2 size={20} color={colors.success} />
            <Text style={[typography.bodyMedium, styles.paidText]}>
              This bill has been paid. Receipt saved to Bill History.
            </Text>
          </View>
        )}

        <View style={styles.securityNote}>
          <ShieldCheck size={15} color={colors.success} />
          <Text style={[typography.caption, styles.securityText]}>
            Secured UPI Payment • Instant biller confirmation
          </Text>
        </View>
      </ScrollView>

      {!isPaid ? (
        <SafeAreaView edges={['bottom']} style={styles.footerSafeArea}>
          <View style={styles.footer}>
            <View style={styles.footerAmount}>
              <Text style={[typography.small, styles.footerLabel]}>Total</Text>
              <Text style={[typography.h2, styles.footerValue]}>
                ₹{bill.amount.toLocaleString('en-IN')}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.payButton}
              onPress={handlePayNow}
              activeOpacity={0.85}>
              <Text style={[typography.h3, styles.payButtonText]}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      ) : (
        <SafeAreaView edges={['bottom']} style={styles.paidBottomSafeArea} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  header: {
    backgroundColor: colors.navy,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    color: colors.textInverse,
  },
  placeholder: {
    width: 30,
  },
  accentStrip: {
    height: 3,
    backgroundColor: colors.primary,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
  },
  provider: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  amountBox: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    alignItems: 'center',
  },
  amountLabel: {
    color: colors.textMuted,
    letterSpacing: 0.8,
    fontWeight: '700',
  },
  amountValue: {
    color: colors.navy,
    fontSize: 34,
    marginVertical: spacing.xs,
  },
  duePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    gap: 6,
    marginTop: 4,
  },
  dueText: {
    color: colors.navy,
    fontWeight: '600',
  },
  detailsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeading: {
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    color: colors.textSecondary,
  },
  detailValue: {
    color: colors.textPrimary,
  },
  riskValue: {
    color: colors.danger,
  },
  rowDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.xs,
  },
  aiCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  aiIconBox: {
    width: 26,
    height: 26,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiTitle: {
    color: colors.navy,
  },
  aiText: {
    color: colors.textSecondary,
  },
  warningCard: {
    backgroundColor: colors.dangerBg,
    borderRadius: radius.sm,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderLeftWidth: 4,
    borderLeftColor: colors.danger,
  },
  warnIconBox: {
    width: 26,
    height: 26,
    borderRadius: radius.sm,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningTitle: {
    color: colors.danger,
  },
  warningText: {
    color: '#7F1D1D',
  },
  paidCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successBg,
    borderRadius: radius.sm,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  paidText: {
    color: colors.success,
    flex: 1,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.xs,
  },
  securityText: {
    color: colors.textMuted,
  },
  footerSafeArea: {
    backgroundColor: colors.surface,
  },
  paidBottomSafeArea: {
    backgroundColor: colors.background,
  },
  footer: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  footerAmount: {
    justifyContent: 'center',
  },
  footerLabel: {
    color: colors.textMuted,
  },
  footerValue: {
    color: colors.navy,
  },
  payButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  payButtonDisabled: {
    backgroundColor: colors.textMuted,
  },
  payButtonText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
});
