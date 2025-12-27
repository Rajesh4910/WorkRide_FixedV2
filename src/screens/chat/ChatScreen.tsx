import React, { useMemo, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

type ChatRouteParams = {
  threadId: string;
  title?: string;
};

type Msg = {
  id: string;
  text: string;
  from: 'HOST' | 'RIDER';
  ts: number;
};

type Decision = 'ACCEPT' | 'REJECT' | null;

export function ChatScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();

  const { threadId, title } = (route.params || {}) as ChatRouteParams;

  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Msg[]>(() => [
    {
      id: 'm1',
      text: 'Hi! I requested 1 seat. Can you confirm pickup time?',
      from: 'RIDER',
      ts: Date.now() - 1000 * 60 * 5,
    },
    {
      id: 'm2',
      text: 'Sure — please be ready in 10 minutes near Dublin 2.',
      from: 'HOST',
      ts: Date.now() - 1000 * 60 * 3,
    },
  ]);

  // ✅ Accept/Reject state
  const [decision, setDecision] = useState<Decision>(null);
  const [decisionComment, setDecisionComment] = useState('');

  const listData = useMemo(() => [...messages].reverse(), [messages]);
  const listRef = useRef<FlatList<Msg>>(null);

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newMsg: Msg = {
      id: `m_${Date.now()}`,
      text: trimmed,
      from: 'HOST',
      ts: Date.now(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setText('');

    setTimeout(() => {
      listRef.current?.scrollToOffset?.({ offset: 0, animated: true });
    }, 50);
  };

  const confirmDecision = () => {
    if (!decision) return;

    Alert.alert(
      decision === 'ACCEPT' ? 'Ride Accepted' : 'Ride Rejected',
      decisionComment.trim() ? decisionComment.trim() : 'No comment'
    );

    // reset
    setDecision(null);
    setDecisionComment('');

    // ✅ Go back to Dashboard (tabs root)
    // HostStack: HostRootTabs -> (tabs) -> HostHome
    navigation.getParent()?.navigate('HostRootTabs');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.safe}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Hint row */}
        <View style={styles.topHint}>
          <Text style={[Typography.body, { color: Colors.muted }]}>
            {title ? title : 'Chat'} • {threadId || 'thread'}
          </Text>
        </View>

        {/* ✅ Accept/Reject section (MVP) */}
        <View style={styles.actionBar}>
          {!decision ? (
            <View style={styles.actionRow}>
              <Pressable
                style={[styles.actionBtn, styles.acceptBtn]}
                onPress={() => setDecision('ACCEPT')}
              >
                <Text style={styles.actionText}>Accept</Text>
              </Pressable>

              <Pressable
                style={[styles.actionBtn, styles.rejectBtn]}
                onPress={() => setDecision('REJECT')}
              >
                <Text style={styles.actionText}>Reject</Text>
              </Pressable>
            </View>
          ) : (
            <View style={{ gap: 10 }}>
              <Text style={[Typography.body, { color: Colors.muted }]}>
                Comment (optional)
              </Text>

              <TextInput
                value={decisionComment}
                onChangeText={setDecisionComment}
                placeholder={
                  decision === 'ACCEPT'
                    ? 'Add note for rider (optional)'
                    : 'Reason (optional)'
                }
                placeholderTextColor={Colors.muted}
                style={styles.decisionInput}
                multiline
              />

              <View style={styles.actionRow}>
                <Pressable
                  style={[
                    styles.actionBtn,
                    decision === 'ACCEPT' ? styles.acceptBtn : styles.rejectBtn,
                  ]}
                  onPress={confirmDecision}
                >
                  <Text style={styles.actionText}>Confirm</Text>
                </Pressable>

                <Pressable
                  style={[styles.actionBtn, styles.neutralBtn]}
                  onPress={() => {
                    setDecision(null);
                    setDecisionComment('');
                  }}
                >
                  <Text style={[styles.neutralText]}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>

        {/* Messages */}
        <FlatList
          ref={listRef}
          data={listData}
          keyExtractor={(m) => m.id}
          inverted
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const isHost = item.from === 'HOST';
            return (
              <View style={[styles.row, isHost ? styles.rowRight : styles.rowLeft]}>
                <View style={[styles.bubble, isHost ? styles.hostBubble : styles.riderBubble]}>
                  <Text style={[Typography.body, { color: isHost ? '#fff' : Colors.text }]}>
                    {item.text}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        {/* Composer */}
        <View style={styles.composer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Write a message…"
            placeholderTextColor={Colors.muted}
            style={styles.input}
            multiline
          />
          <Pressable onPress={send} style={styles.sendBtn}>
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },

  topHint: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
  },

  // ✅ Accept/Reject area
  actionBar: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  acceptBtn: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  rejectBtn: {
    backgroundColor: Colors.danger,
    borderColor: Colors.danger,
  },
  neutralBtn: {
    backgroundColor: Colors.card,
  },
  actionText: {
    color: '#fff',
    fontWeight: '800',
  },
  neutralText: {
    color: Colors.text,
    fontWeight: '800',
  },
  decisionInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 60,
    color: Colors.text,
  },

  // Messages list
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },

  row: { marginVertical: 6, flexDirection: 'row' },
  rowLeft: { justifyContent: 'flex-start' },
  rowRight: { justifyContent: 'flex-end' },

  bubble: {
    maxWidth: '82%',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  riderBubble: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  hostBubble: {
    backgroundColor: Colors.primary,
  },

  // Composer
  composer: {
    flexDirection: 'row',
    gap: 10,
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.bg,
    alignItems: 'flex-end',
  },

  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: Colors.text,
  },

  sendBtn: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: Colors.primary,
  },
  sendText: { color: '#fff', fontWeight: '800' },
});
