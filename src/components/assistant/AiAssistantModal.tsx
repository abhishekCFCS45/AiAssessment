import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Send, Sparkles, X } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { RootState } from '../../store';
import {
  addAiReply,
  addUserMessage,
  payBill,
} from '../../store/slices/billsSlice';
import { colors, radius, spacing, typography } from '../../theme';
import { AiChatMessage, UpcomingBill } from '../../types/bill.types';

interface AiAssistantModalProps {
  visible: boolean;
  onClose: () => void;
  upcomingBills: UpcomingBill[];
}

const SUGGESTED_QUESTIONS = [
  'When is my next electricity bill due?',
  'Show me bills pending this month.',
];

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  visible,
  onClose,
  upcomingBills,
}) => {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flatListRef = useRef<FlatList<AiChatMessage>>(null);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch();
  const messages = useSelector(
    (state: RootState) => state.bills.aiChatMessages,
  );
  const paidBillIds = useSelector(
    (state: RootState) => state.bills.paidBillIds,
  );

  const handlePayBill = (bill: UpcomingBill) => {
    if (bill.status === 'Paid' || paidBillIds.includes(bill.id)) {
      return;
    }
    dispatch(payBill(bill));
    const transactionId = `TXN${Math.floor(100000 + Math.random() * 900000)}`;
    onClose();
    navigation.navigate('PaymentSuccess', { bill, transactionId });
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSend = (text?: string) => {
    const query = (text ?? input).trim();
    if (!query || isTyping) {
      return;
    }
    dispatch(addUserMessage(query));
    if (!text) {
      setInput('');
    }
    setIsTyping(true);
    timerRef.current = setTimeout(() => {
      dispatch(addAiReply({ query, upcomingBills }));
      setIsTyping(false);
    }, 2000);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={0}
        >
          <View style={styles.header}>
            <View style={styles.headerTitleRow}>
              <Sparkles size={20} color={colors.primary} />
              <Text style={[typography.h2, styles.headerTitle]}>
                AI Bill Assistant
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={22} color={colors.textInverse} />
            </TouchableOpacity>
          </View>

          <View style={styles.suggestionsBar}>
            {SUGGESTED_QUESTIONS.map(q => (
              <TouchableOpacity
                key={q}
                style={styles.chip}
                onPress={() => handleSend(q)}
              >
                <Text style={[typography.caption, styles.chipText]}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.chatList}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
            renderItem={({ item }) => {
              const isUser = item.sender === 'user';
              return (
                <View
                  style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.aiBubble,
                  ]}
                >
                  <Text
                    style={[
                      typography.body,
                      isUser ? styles.userText : styles.aiText,
                    ]}
                  >
                    {item.text}
                  </Text>
                  {item.relatedBills && item.relatedBills.length > 0 ? (
                    <View style={styles.relatedList}>
                      {item.relatedBills.map(bill => {
                        const isPaid =
                          bill.status === 'Paid' ||
                          paidBillIds.includes(bill.id);
                        return (
                          <View key={bill.id} style={styles.relatedCard}>
                            <View style={styles.relatedInfo}>
                              <Text
                                style={[
                                  typography.bodyMedium,
                                  styles.relatedTitle,
                                ]}
                              >
                                {bill.title} ({bill.provider})
                              </Text>
                              <Text
                                style={[typography.caption, styles.relatedMeta]}
                              >
                                Due: {bill.dueDate} • ₹
                                {bill.amount.toLocaleString('en-IN')}
                              </Text>
                            </View>
                            <TouchableOpacity
                              style={[
                                styles.relatedPayBtn,
                                isPaid && styles.relatedPaidBtn,
                              ]}
                              onPress={() => handlePayBill(bill)}
                              disabled={isPaid}
                              activeOpacity={0.85}
                            >
                              <Text
                                style={[
                                  typography.small,
                                  styles.relatedPayText,
                                  isPaid && styles.relatedPaidText,
                                ]}
                              >
                                {isPaid ? 'Paid' : 'Pay Now'}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        );
                      })}
                    </View>
                  ) : null}
                </View>
              );
            }}
            ListFooterComponent={
              isTyping ? (
                <View style={[styles.bubble, styles.aiBubble]}>
                  <Text style={[typography.h3, styles.typingDots]}>...</Text>
                </View>
              ) : undefined
            }
          />

          <SafeAreaView edges={['bottom']} style={styles.inputSafeArea}>
            <View style={styles.inputRow}>
              <TextInput
                style={[typography.body, styles.input]}
                placeholder="Ask about your bills..."
                placeholderTextColor={colors.textMuted}
                value={input}
                onChangeText={setInput}
                onSubmitEditing={() => handleSend()}
              />
              <TouchableOpacity
                style={styles.sendBtn}
                onPress={() => handleSend()}
                activeOpacity={0.8}
              >
                <Send size={18} color={colors.textInverse} />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.navy,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    color: colors.textInverse,
  },
  closeBtn: {
    padding: 4,
  },
  suggestionsBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  chipText: {
    color: colors.navy,
    fontWeight: '600',
  },
  chatList: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  bubble: {
    maxWidth: '85%',
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.navy,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  userText: {
    color: colors.textInverse,
  },
  aiText: {
    color: colors.textPrimary,
  },
  typingDots: {
    color: colors.primary,
    letterSpacing: 3,
  },
  relatedList: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  relatedCard: {
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: radius.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  relatedInfo: {
    flex: 1,
  },
  relatedPayBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  relatedPaidBtn: {
    backgroundColor: colors.successBg,
  },
  relatedPayText: {
    color: colors.textInverse,
    fontWeight: '700',
  },
  relatedPaidText: {
    color: colors.success,
  },
  relatedTitle: {
    color: colors.textPrimary,
  },
  relatedMeta: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  inputSafeArea: {
    backgroundColor: colors.surface,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
