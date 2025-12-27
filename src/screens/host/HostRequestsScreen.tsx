import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { WrCard } from '@/components/WrCard';
import { WrButton } from '@/components/WrButton';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import { Colors } from '@/theme/colors';
import type { HostTabParamList } from '@/navigation/tabs/HostTabs';
import { useHostInbox } from '@/state/HostInboxContext';

type ActionType = 'ACCEPT' | 'REJECT' | null;

export function HostRequestsScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<HostTabParamList>>();
  const { markAllRead } = useHostInbox();

  const [action, setAction] = useState<ActionType>(null);
  const [comment, setComment] = useState('');

  const openChat = () => {
    markAllRead();
    // Chat is in HostStack (parent navigator)
    navigation.getParent()?.navigate('Chat', {
      threadId: 'req_rider_citycentre_001',
      title: 'Rider • City Centre',
    });
  };

  const confirmAction = () => {
    markAllRead();

    const cleanComment = comment.trim();

    if (action === 'ACCEPT') {
      Alert.alert(
        'Ride Accepted',
        cleanComment ? `Comment: ${cleanComment}` : 'Ride request accepted.'
      );
    } else if (action === 'REJECT') {
      Alert.alert(
        'Ride Rejected',
        cleanComment ? `Comment: ${cleanComment}` : 'Ride request rejected.'
      );
    }

    // Reset state and go back to dashboard
    setAction(null);
    setComment('');
    navigation.navigate('HostHome');
  };

  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h3}>Pending request</Text>

        <Text style={[Typography.body, { marginTop: 6 }]}>
          Rider to City Centre
        </Text>

        <Text style={[Typography.body, styles.muted]}>
          Seats requested: 1 • Pickup: Dublin 2
        </Text>

        {/* ACTION BUTTONS */}
        {!action && (
          <View style={styles.row}>
            <WrButton title="Accept" onPress={() => setAction('ACCEPT')} />
            <WrButton
              title="Reject"
              onPress={() => setAction('REJECT')}
              variant="danger"
            />
            <WrButton title="Chat" onPress={openChat} variant="secondary" />
          </View>
        )}

        {/* COMMENT BOX (only after action selected) */}
        {action && (
          <>
            <Text style={[Typography.body, { marginTop: Spacing.md }]}>
              Comment (optional)
            </Text>

            <TextInput
              value={comment}
              onChangeText={setComment}
              placeholder={
                action === 'ACCEPT'
                  ? 'Add a note for the rider (optional)'
                  : 'Reason for rejection (optional)'
              }
              placeholderTextColor={Colors.muted}
              style={styles.input}
              multiline
            />

            <View style={styles.row}>
              <WrButton
                title={action === 'ACCEPT' ? 'Confirm Accept' : 'Confirm Reject'}
                onPress={confirmAction}
                variant={action === 'REJECT' ? 'danger' : 'primary'}
              />

              <WrButton
                title="Cancel"
                onPress={() => {
                  setAction(null);
                  setComment('');
                }}
                variant="secondary"
              />
            </View>
          </>
        )}
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
  muted: {
    marginTop: 6,
    color: Colors.muted,
  },
  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 70,
    color: Colors.text,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    flexWrap: 'wrap',
  },
});
