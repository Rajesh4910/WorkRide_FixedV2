import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { WrCard } from '@/components/WrCard';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import { useHostInbox } from '@/state/HostInboxContext';

type InboxItem = {
  id: string;
  title: string;
  subtitle: string;
  unread: boolean;
};

const MOCK_INBOX: InboxItem[] = [
  {
    id: 'req_rider_citycentre_001',
    title: 'Rider • City Centre',
    subtitle: 'Seats: 1 • Pickup: Dublin 2',
    unread: true,
  },
  {
    id: 'req_rider_airport_002',
    title: 'Rider • Airport',
    subtitle: 'Seats: 2 • Pickup: Dublin 8',
    unread: false,
  },
];

export function HostInboxScreen() {
  const navigation = useNavigation<any>();
  const { markAllRead } = useHostInbox();

  const openThread = (item: InboxItem) => {
    markAllRead();
    navigation.navigate('Chat', { threadId: item.id, title: item.title });
  };

  return (
    <View style={styles.container}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md, color: Colors.text }]}>
        Inbox
      </Text>

      <Text style={[Typography.body, { color: Colors.muted, marginBottom: Spacing.lg }]}>
        Ride requests and messages
      </Text>

      <FlatList
        data={MOCK_INBOX}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: Spacing.md, paddingBottom: Spacing.lg }}
        renderItem={({ item }) => (
          <Pressable onPress={() => openThread(item)}>
            <WrCard style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.h3, { color: Colors.text }]}>{item.title}</Text>

                  <Text style={[Typography.body, { color: Colors.muted, marginTop: 4 }]}>
                    {item.subtitle}
                  </Text>
                </View>

                {item.unread && <View style={styles.unreadDot} />}
              </View>
            </WrCard>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // ✅ FIX: use Colors.bg (your theme has bg, not background)
  container: {
    flex: 1,
    padding: Spacing.lg,
    backgroundColor: Colors.bg,
  },

  card: {
    borderWidth: 1,
    borderColor: Colors.border,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.danger,
  },
});
