import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AlertTriangle, Bell, Sparkles } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { AppNotification, NotificationType } from '../../types/bill.types';

interface NotificationCardProps {
  notification: AppNotification;
  onPress: () => void;
}

const ICON_MAP: Record<
  NotificationType,
  { color: string; bg: string; Icon: React.ComponentType<{ size?: number; color?: string }> }
> = {
  ai_recommendation: { color: colors.primary, bg: colors.primaryLight, Icon: Sparkles },
  late_warning: { color: colors.danger, bg: colors.dangerBg, Icon: AlertTriangle },
  due_reminder: { color: colors.navy, bg: '#EBF0FA', Icon: Bell },
};

export const NotificationCard: React.FC<NotificationCardProps> = React.memo(
  ({ notification, onPress }) => {
    const config = ICON_MAP[notification.type];
    const IconComponent = config.Icon;

    return (
      <TouchableOpacity
        style={[styles.card, !notification.read && styles.unreadCard]}
        onPress={onPress}
        activeOpacity={0.85}>
        {!notification.read ? (
          <View style={styles.unreadBadge}>
            <Text style={[typography.small, styles.unreadBadgeText]}>
              Unread
            </Text>
          </View>
        ) : null}

        <View style={[styles.iconBox, { backgroundColor: config.bg }]}>
          <IconComponent size={18} color={config.color} />
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[typography.bodyMedium, styles.title]} numberOfLines={1}>
              {notification.title}
            </Text>
            <Text style={[typography.small, styles.time]}>
              {notification.timestamp}
            </Text>
          </View>
          <Text style={[typography.body, styles.message]}>
            {notification.message}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    gap: spacing.md,
  },
  unreadCard: {
    backgroundColor: '#FFFBF7',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    flex: 1,
  },
  time: {
    color: colors.textMuted,
  },
  message: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  unreadBadge: {
    position: 'absolute',
    top: -10,
    left: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 1,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  unreadBadgeText: {
    color: colors.primary,
    fontWeight: '700',
  },
});
