import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Sparkles, Wifi, WifiOff, Zap } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { toggleOfflineMode } from '../../store/slices/billsSlice';
import { colors, radius, spacing, typography } from '../../theme';

interface HeaderBarProps {
  title: string;
  subtitle?: string;
  onOpenAiAssistant?: () => void;
  showOfflineToggle?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  subtitle,
  onOpenAiAssistant,
  showOfflineToggle = false,
  onBack,
  rightAction,
}) => {
  const dispatch = useDispatch();
  const isOffline = useSelector((state: RootState) => state.bills.isOffline);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {onBack ? (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <ArrowLeft size={22} color={colors.textInverse} />
          </TouchableOpacity>
        ) : (
          <View style={styles.brandBadge}>
            <Zap size={18} color={colors.primary} />
          </View>
        )}

        <View style={styles.left}>
          <Text
            style={[
              typography.h2,
              styles.title,
              onBack ? styles.centeredTitle : undefined,
            ]}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[
                typography.caption,
                styles.subtitle,
                onBack ? styles.centeredTitle : undefined,
              ]}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {onBack && !showOfflineToggle && !onOpenAiAssistant && !rightAction ? (
          <View style={styles.rightPlaceholder} />
        ) : (
          <View style={styles.actions}>
            {rightAction}
          {showOfflineToggle ? (
            <TouchableOpacity
              style={[styles.offlineBtn, isOffline && styles.offlineBtnActive]}
              onPress={() => dispatch(toggleOfflineMode())}
              activeOpacity={0.8}
              accessibilityLabel="Toggle offline mode">
              {isOffline ? (
                <WifiOff size={15} color={colors.warning} />
              ) : (
                <Wifi size={15} color="#CBD5E1" />
              )}
            </TouchableOpacity>
          ) : null}

          {onOpenAiAssistant ? (
            <TouchableOpacity
              style={styles.aiButton}
              onPress={onOpenAiAssistant}
              activeOpacity={0.85}
              accessibilityLabel="Open AI Bill Assistant">
              <Sparkles size={15} color={colors.textInverse} />
              <Text style={[typography.caption, styles.aiText]}>Ask AI</Text>
            </TouchableOpacity>
          ) : null}
          </View>
        )}
      </View>
      <View style={styles.accentStrip} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.navy,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backButton: {
    padding: 4,
  },
  brandBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.navyLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(244, 121, 32, 0.35)',
  },
  left: {
    flex: 1,
  },
  title: {
    color: colors.textInverse,
  },
  centeredTitle: {
    textAlign: 'center',
  },
  rightPlaceholder: {
    width: 30,
  },
  subtitle: {
    color: '#CBD5E1',
    marginTop: 3,
    lineHeight: 17,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  offlineBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.navyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineBtnActive: {
    backgroundColor: '#3B2F13',
    borderWidth: 1,
    borderColor: colors.warning,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    gap: 5,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 3,
  },
  aiText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
  accentStrip: {
    height: 3,
    backgroundColor: colors.primary,
  },
});
