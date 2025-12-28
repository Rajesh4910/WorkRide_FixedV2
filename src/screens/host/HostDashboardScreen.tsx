import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { WrCard } from '@/components/WrCard';
import { WrButton } from '@/components/WrButton';
import { useAuth } from '@/state/AuthContext';
import { mockRides } from '@/data/mock';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export function HostDashboardScreen() {
  const { displayName, signOut } = useAuth();

  return (
    <View style={styles.container}>
      {/* HEADER CARD */}
      <WrCard>
        <Text style={Typography.h2}>Hi {displayName} 👋</Text>

          /*<Text style={{ marginTop: 6, color: Colors.success, fontWeight: '700' }}>
            DASHBOARD • BUILD 25-Dec • v3
          </Text>*/

        <Text style={[Typography.body, styles.subtitle]}>
          Manage your rides, requests, and earnings.
        </Text>

        <WrButton
          title="Switch Role (Logout)"
          onPress={signOut}
          variant="secondary"
          style={{ marginTop: Spacing.md }}
        />
      </WrCard>

      {/* UPCOMING RIDES */}
      <View style={styles.sectionHeader}>
        <Text style={Typography.h3}>Your upcoming rides</Text>
        <Text style={styles.mutedSmall}>
          {mockRides.length} scheduled
        </Text>
      </View>

      <FlatList
        data={mockRides}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <WrCard>
            <Text style={Typography.h3}>
              {item.from} → {item.to}
            </Text>

            <Text style={[Typography.body, styles.mutedLine]}>
              Seats: {item.seatsAvailable}/{item.seatsTotal} • €{item.pricePerSeat}/seat
            </Text>
          </WrCard>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },

  subtitle: {
    color: Colors.muted,
    marginTop: 6,
  },

  sectionHeader: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },

  mutedSmall: {
    color: Colors.muted,
    fontSize: 12,
  },

  listContent: {
    gap: Spacing.md,
    paddingVertical: Spacing.md,
  },

  mutedLine: {
    color: Colors.muted,
    marginTop: 6,
  },
});
