import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { WrCard } from '@/components/WrCard';
import { WrButton } from '@/components/WrButton';
import { WrTextField } from '@/components/WrTextField';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export function HostCreateRideScreen() {
  const [from, setFrom] = useState('Dublin City');
  const [to, setTo] = useState('Swords');
  const [price, setPrice] = useState('5');
  const [seats, setSeats] = useState('3');

  const canSubmit = useMemo(() => {
    const p = Number(price);
    const s = Number(seats);
    return from.trim().length > 1 && to.trim().length > 1 && p >= 0 && s >= 1 && s <= 6;
  }, [from, to, price, seats]);

  const submit = () => {
    Alert.alert(
      'Ride created (mock)',
      `From: ${from}\nTo: ${to}\nPrice: €${price}/seat\nSeats: ${seats}`,
    );
  };

  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h2}>Create a Ride</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          This is MVP scaffolding. Next step: save to Firestore.
        </Text>

        <View style={{ height: Spacing.lg }} />

        <WrTextField label="From" value={from} onChangeText={setFrom} placeholder="Pickup area" />
        <WrTextField label="To" value={to} onChangeText={setTo} placeholder="Drop area" />
        <WrTextField label="Price per seat (€)" value={price} onChangeText={setPrice} keyboardType="number-pad" />
        <WrTextField label="Seats available" value={seats} onChangeText={setSeats} keyboardType="number-pad" />

        <WrButton title="Publish Ride" onPress={submit} disabled={!canSubmit} />
      </WrCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
});
