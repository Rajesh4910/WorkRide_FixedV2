import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { WrButton } from '@/components/WrButton';
import { WrCard } from '@/components/WrCard';
import { WrTextField } from '@/components/WrTextField';
import { useAuth } from '@/state/AuthContext';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import type { UserRole } from '@/types/models';

export function RoleSelectionScreen() {
  const { setRole, displayName, setDisplayName } = useAuth();
  const [name, setName] = useState(displayName);

  const pick = async (role: UserRole) => {
    await setDisplayName(name.trim() || 'User');
    await setRole(role);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../assets/icon.png')} style={styles.logo} />
        <Text style={[Typography.h1, { color: Colors.text }]}>WorkRide</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          Carpool MVP • Host earns per seat • Rider books rides
        </Text>
      </View>

      <WrCard style={{ width: '100%' }}>
        <WrTextField label="Your name" value={name} onChangeText={setName} placeholder="e.g., Rajesh" />
        <Text style={[Typography.h3, { marginBottom: Spacing.md }]}>Choose your role</Text>

        <WrButton title="Continue as Host / Driver" onPress={() => pick('HOST')} style={{ marginBottom: Spacing.md }} />
        <WrButton title="Continue as Rider / Guest" onPress={() => pick('RIDER')} variant="secondary" />
        <Text style={[Typography.small, { color: Colors.muted, marginTop: Spacing.md }]}>
          Tip: You can switch roles later from Account.
        </Text>
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.xl,
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  header: { alignItems: 'center' },
  logo: { width: 64, height: 64, marginBottom: 12, borderRadius: 16 },
});
