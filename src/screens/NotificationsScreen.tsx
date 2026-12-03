import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { NotificationCard } from '../components/bills/NotificationCard';
import { HeaderBar } from '../components/common/HeaderBar';
import { RootState } from '../store';
import {
  markAllNotificationsRead,
  markNotificationRead,
} from '../store/slices/billsSlice';
import { colors, spacing, typography } from '../theme';

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const notifications = useSelector(
    (state: RootState) => state.bills.notifications,
  );
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar title="Notifications" onBack={() => navigation.goBack()} />

      <View style={styles.body}>
        <View style={styles.topBar}>
          <View style={styles.unreadPill}>
            <Text style={[typography.small, styles.unreadText]}>
              {unreadCount} Unread
            </Text>
          </View>
          {unreadCount > 0 ? (
            <TouchableOpacity
              onPress={() => dispatch(markAllNotificationsRead())}
              activeOpacity={0.8}>
              <Text style={[typography.caption, styles.markAll]}>
                Mark all as read
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <NotificationCard
              notification={item}
              onPress={() => dispatch(markNotificationRead(item.id))}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  body: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  unreadPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  unreadText: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  markAll: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  listContent: {
    padding: spacing.lg,
  },
});
