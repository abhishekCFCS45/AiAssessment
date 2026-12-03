import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { AiRecommendation } from '../../types/bill.types';

interface AiRecommendationCardProps {
  recommendation: AiRecommendation;
  onPayNow: () => void;
  onPressDetails: () => void;
}

export const AiRecommendationCard: React.FC<AiRecommendationCardProps> = React.memo(
  ({ recommendation, onPayNow, onPressDetails }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.92}
      onPress={onPressDetails}>
      <View style={styles.badgeRow}>
        <View style={styles.aiPill}>
          <Sparkles size={13} color={colors.navy} />
          <Text style={[typography.small, styles.aiPillText]}>
            AI SMART REMINDER
          </Text>
        </View>
        <Text style={[typography.small, styles.urgencyText]}>
          High Priority
        </Text>
      </View>

      <Text style={[typography.h2, styles.headline]}>
        {recommendation.headline}
      </Text>

      <Text style={[typography.amountLg, styles.amount]}>
        Amount: ₹{recommendation.amount.toLocaleString('en-IN')}
      </Text>

      <Text style={[typography.body, styles.insight]}>
        {recommendation.patternInsight}
      </Text>

      <View style={styles.footer}>
        <Text style={[typography.caption, styles.subtext]}>
          {recommendation.subtext}
        </Text>
        <TouchableOpacity
          style={styles.payButton}
          onPress={onPayNow}
          activeOpacity={0.85}>
          <Text style={[typography.bodyMedium, styles.payButtonText]}>
            Pay Now
          </Text>
          <ArrowRight size={16} color={colors.textInverse} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  ),
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.primary,
    shadowColor: colors.navy,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  aiPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    gap: 4,
  },
  aiPillText: {
    color: colors.navy,
    fontWeight: '700',
  },
  urgencyText: {
    color: colors.danger,
    fontWeight: '700',
  },
  headline: {
    color: colors.textPrimary,
    marginBottom: 4,
  },
  amount: {
    color: colors.navy,
    marginBottom: spacing.sm,
  },
  insight: {
    color: colors.textSecondary,
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  subtext: {
    color: colors.danger,
    flex: 1,
    fontWeight: '600',
  },
  payButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radius.full,
    gap: 6,
  },
  payButtonText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
});
