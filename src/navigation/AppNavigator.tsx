import React from 'react';
import { Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Bell, CalendarClock, History } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { BillHistoryScreen } from '../screens/BillHistoryScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { PaymentSuccessScreen } from '../screens/PaymentSuccessScreen';
import { ReminderDetailsScreen } from '../screens/ReminderDetailsScreen';
import { UpcomingBillsScreen } from '../screens/UpcomingBillsScreen';
import { RootState } from '../store';
import { colors } from '../theme';
import { UpcomingBill } from '../types/bill.types';

export type RootStackParamList = {
  MainTabs: undefined;
  ReminderDetails: { bill: UpcomingBill };
  PaymentSuccess: { bill: UpcomingBill; transactionId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs: React.FC = () => {
  const insets = useSafeAreaInsets();
  const unreadCount = useSelector(
    (state: RootState) =>
      state.bills.notifications.filter(n => !n.read).length,
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarButton: props => (
          <Pressable
            {...(props as any)}
            android_ripple={null}
            style={[props.style, { opacity: 1 }]}
          />
        ),
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 76 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 16),
          paddingTop: 10,
        },
      }}>
      <Tab.Screen
        name="Upcoming"
        component={UpcomingBillsScreen}
        options={{
          tabBarLabel: 'Upcoming',
          tabBarIcon: ({ color, size }) => (
            <CalendarClock size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={BillHistoryScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ color, size }) => (
            <History size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={NotificationsScreen}
        options={{
          tabBarLabel: 'Alerts',
          tabBarBadge: unreadCount > 0 ? unreadCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <Bell size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ReminderDetails" component={ReminderDetailsScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
