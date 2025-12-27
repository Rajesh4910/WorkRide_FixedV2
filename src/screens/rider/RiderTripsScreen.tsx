import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WrCard } from '@/components/WrCard';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export function RiderTripsScreen() {
  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h2}>Activity</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          Your requested/accepted trips will appear here once we connect Firebase.
        </Text>
        <View style={{ height: Spacing.lg }} />
        <Text style={[Typography.body, { color: Colors.muted }]}>• No trips yet (mock)</Text>
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
});
