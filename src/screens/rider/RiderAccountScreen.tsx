import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WrButton } from '@/components/WrButton';
import { WrCard } from '@/components/WrCard';
import { useAuth } from '@/state/AuthContext';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export function RiderAccountScreen() {
  const { displayName, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h2}>{displayName}</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          Rider account (MVP).
        </Text>

        <WrButton
          title="Switch Role (Logout to Role Screen)"
          onPress={signOut}
          variant="secondary"
          style={{ marginTop: Spacing.lg }}
        />
      </WrCard>

      <WrCard style={{ marginTop: Spacing.lg }}>
        <Text style={Typography.h3}>Next upgrades</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          {'• Firebase Auth + Profile\n'}
          {'• Payments (Stripe)\n'}
          {'• Messaging\n'}
          {'• Live tracking'}
        </Text>
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
});
