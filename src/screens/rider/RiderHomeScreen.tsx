import React, { useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { WrButton } from '@/components/WrButton';
import { WrCard } from '@/components/WrCard';
import { WrTextField } from '@/components/WrTextField';
import { mockRides } from '@/data/mock';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import type { Ride } from '@/types/models';

export function RiderHomeScreen() {
  const [from, setFrom] = useState('Dublin City');
  const [to, setTo] = useState('Swords');

  const results = useMemo(() => {
    const f = from.trim().toLowerCase();
    const t = to.trim().toLowerCase();
    return mockRides.filter(r =>
      r.from.toLowerCase().includes(f) && r.to.toLowerCase().includes(t)
    );
  }, [from, to]);

  const request = (ride: Ride) => {
    Alert.alert('Request sent (mock)', `Requested 1 seat from ${ride.hostName} for ${ride.from} → ${ride.to}`);
  };

  return (
    <View style={styles.container}>
      <WrCard>
        <Text style={Typography.h2}>Find a Ride</Text>
        <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
          Search and request a seat. (Mock data now.)
        </Text>
        <View style={{ height: Spacing.lg }} />
        <WrTextField label="From" value={from} onChangeText={setFrom} placeholder="Pickup area" />
        <WrTextField label="To" value={to} onChangeText={setTo} placeholder="Drop area" />
      </WrCard>

      <Text style={[Typography.h3, { marginTop: Spacing.lg }]}>Available rides</Text>
      <FlatList
        data={results}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: Spacing.md, paddingVertical: Spacing.md }}
        renderItem={({ item }) => (
          <WrCard>
            <Text style={Typography.h3}>{item.from} → {item.to}</Text>
            <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
              Host: {item.hostName} • Seats: {item.seatsAvailable}/{item.seatsTotal} • €{item.pricePerSeat}/seat
            </Text>
            <WrButton title="Request 1 Seat" onPress={() => request(item)} style={{ marginTop: Spacing.md }} />
          </WrCard>
        )}
        ListEmptyComponent={<Text style={{ color: Colors.muted, marginTop: Spacing.md }}>No rides match your search.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
});
