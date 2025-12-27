import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WrCard } from '@/components/WrCard';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export function HostEarningsScreen() {
  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h2}>Earnings (mock)</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          Add Stripe Connect later for payouts.
        </Text>

        <View style={styles.row}>
          <Text style={Typography.h3}>This week</Text>
          <Text style={Typography.h3}>€42.00</Text>
        </View>
        <View style={styles.row}>
          <Text style={[Typography.body, { color: Colors.muted }]}>Trips</Text>
          <Text style={[Typography.body, { color: Colors.muted }]}>7</Text>
        </View>
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.md },
});
