import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { colors, spacing, typography } from '../../theme';

export const OfflineBanner: React.FC = () => (
  <View style={styles.banner}>
    <WifiOff size={15} color={colors.warning} />
    <Text style={[typography.caption, styles.text]}>
      Offline Mode • Showing cached bills & reminders from local storage
    </Text>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#FDE68A',
    gap: spacing.sm,
  },
  text: {
    color: '#92400E',
    flex: 1,
  },
});
