import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { WrCard } from '@/components/WrCard';
import { WrButton } from '@/components/WrButton';
import { WrTextField } from '@/components/WrTextField';
import { Colors } from '@/theme/colors';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

type CarOption = { make: string; model: string };

const CAR_OPTIONS: CarOption[] = [
  { make: 'Audi', model: 'A3' },
  { make: 'Audi', model: 'A4' },
  { make: 'Audi', model: 'Q3' },
  { make: 'BMW', model: '3 Series' },
  { make: 'BMW', model: '5 Series' },
  { make: 'BMW', model: 'X1' },
  { make: 'Tesla', model: 'Model 3' },
  { make: 'Tesla', model: 'Model Y' },
  { make: 'Volkswagen', model: 'Golf' },
  { make: 'Volkswagen', model: 'Passat' },
  { make: 'Skoda', model: 'Octavia' },
  { make: 'Skoda', model: 'Superb' },
  { make: 'Toyota', model: 'Corolla' },
  { make: 'Toyota', model: 'Yaris' },
  { make: 'Hyundai', model: 'i30' },
  { make: 'Hyundai', model: 'Tucson' },
  { make: 'Kia', model: 'Sportage' },
  { make: 'Kia', model: 'Ceed' },
  { make: 'Ford', model: 'Focus' },
  { make: 'Ford', model: 'Kuga' },
  { make: 'Nissan', model: 'Qashqai' },
  { make: 'Nissan', model: 'Leaf' },
  { make: 'Peugeot', model: '308' },
  { make: 'Renault', model: 'Clio' },
  { make: 'Honda', model: 'Civic' },
  { make: 'Mercedes-Benz', model: 'A-Class' },
  { make: 'Mercedes-Benz', model: 'C-Class' },
  { make: 'Volvo', model: 'XC40' },
];

const COLOR_SWATCHES = [
  { name: 'Black', value: '#111111' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Grey', value: '#8C8C8C' },
  { name: 'Silver', value: '#C0C0C0' },
  { name: 'Blue', value: '#2E6CE6' },
  { name: 'Red', value: '#E53935' },
  { name: 'Green', value: '#2E7D32' },
  { name: 'Yellow', value: '#FBC02D' },
];

type RepeatType = 'NONE' | 'DAILY' | 'WEEKLY' | 'CUSTOM';
type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function pad2(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}
function formatDateYYYYMMDD(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
const isValidHex = (hex: string) => /^#([0-9a-fA-F]{6})$/.test(hex.trim());

type RideForm = {
  date: string;
  time: string;
  repeatType: RepeatType;
  repeatDays: DayKey[];
  carText: string;
  carReg: string;
  selectedColor: string;
  customColor: string;
};

export function HostCreateRideScreen() {
  // Ride details
  const [from, setFrom] = useState('Dublin City');
  const [to, setTo] = useState('Swords');
  const [price, setPrice] = useState('5');
  const [seats, setSeats] = useState('3');

  const initial: RideForm = useMemo(
    () => ({
      date: formatDateYYYYMMDD(new Date()),
      time: '08:30',
      repeatType: 'NONE',
      repeatDays: [],
      carText: 'Audi A3',
      carReg: '',
      selectedColor: '#8C8C8C',
      customColor: '',
    }),
    []
  );

  // Draft/Edit pattern
  const [saved, setSaved] = useState<RideForm>(initial);
  const [draft, setDraft] = useState<RideForm>(initial);
  const [isEditing, setIsEditing] = useState(true);

  // Car modal/search
  const [showCarModal, setShowCarModal] = useState(false);
  const [carSearch, setCarSearch] = useState('');

  const filteredCars = useMemo(() => {
    const q = carSearch.trim().toLowerCase();
    if (!q) return CAR_OPTIONS; // ✅ show all immediately
    return CAR_OPTIONS.filter((c) =>
      `${c.make} ${c.model}`.toLowerCase().includes(q)
    );
  }, [carSearch]);

  const data = isEditing ? draft : saved;

  const pickCar = (c: CarOption) => {
    if (!isEditing) return;
    setDraft((p) => ({ ...p, carText: `${c.make} ${c.model}` }));
    setShowCarModal(false);
    setCarSearch('');
  };

  const setToday = () => {
    if (!isEditing) return;
    setDraft((p) => ({ ...p, date: formatDateYYYYMMDD(new Date()) }));
  };

  const setTomorrow = () => {
    if (!isEditing) return;
    const d = new Date();
    d.setDate(d.getDate() + 1);
    setDraft((p) => ({ ...p, date: formatDateYYYYMMDD(d) }));
  };

  const setRepeatType = (t: RepeatType) => {
    if (!isEditing) return;
    setDraft((p) => ({
      ...p,
      repeatType: t,
      repeatDays: t === 'CUSTOM' ? p.repeatDays : [],
    }));
  };

  const toggleDay = (day: DayKey) => {
    if (!isEditing) return;
    setDraft((p) => {
      const exists = p.repeatDays.includes(day);
      const next = exists ? p.repeatDays.filter((d) => d !== day) : [...p.repeatDays, day];
      return { ...p, repeatDays: next };
    });
  };

  const onPickSwatch = (hex: string) => {
    if (!isEditing) return;
    setDraft((p) => ({ ...p, selectedColor: hex, customColor: '' }));
  };

  const onCustomColorChange = (hex: string) => {
    if (!isEditing) return;
    setDraft((p) => ({ ...p, customColor: hex }));
  };

  const activeColor =
    draft.customColor.trim().length > 0 && isValidHex(draft.customColor)
      ? draft.customColor.trim()
      : draft.selectedColor;

  const startEdit = () => {
    setDraft(saved);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(saved);
    setIsEditing(false);
  };

  const canSubmit =
    from.trim().length > 0 &&
    to.trim().length > 0 &&
    Number(seats) > 0 &&
    /^\d{4}-\d{2}-\d{2}$/.test(draft.date.trim()) &&
    /^\d{2}:\d{2}$/.test(draft.time.trim()) &&
    (draft.customColor.trim().length === 0 || isValidHex(draft.customColor)) &&
    (draft.repeatType !== 'CUSTOM' || draft.repeatDays.length > 0);

  const submit = () => {
    if (!canSubmit) {
      Alert.alert('Missing info', 'Please fill all required fields correctly.');
      return;
    }

    const finalToSave: RideForm = {
      ...draft,
      selectedColor: activeColor,
      customColor: '',
    };

    setSaved(finalToSave);
    setDraft(finalToSave);
    setIsEditing(false);

    Alert.alert(
      'Ride published (mock)',
      `From: ${from}\nTo: ${to}\nPrice: €${price}/seat\nSeats: ${seats}\nDate: ${finalToSave.date} ${finalToSave.time}\nCar: ${finalToSave.carText}`
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <WrCard>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h2}>Host a ride</Text>
              <Text style={[Typography.body, { color: Colors.muted, marginTop: 6 }]}>
                Add schedule + car details so riders can trust the listing.
              </Text>
            </View>

            {!isEditing ? (
              <WrButton title="Edit" variant="secondary" onPress={startEdit} />
            ) : (
              <View style={{ gap: 10 }}>
                <WrButton title="Publish" onPress={submit} disabled={!canSubmit} />
                <WrButton title="Cancel" variant="secondary" onPress={cancelEdit} />
              </View>
            )}
          </View>

          <View style={{ marginTop: Spacing.lg }}>
            <Text style={styles.sectionTitle}>Ride details</Text>
            <WrTextField label="From" value={from} onChangeText={setFrom} placeholder="Pickup area" />
            <WrTextField label="To" value={to} onChangeText={setTo} placeholder="Drop area" />
            <WrTextField
              label="Price per seat (€)"
              value={price}
              onChangeText={setPrice}
              placeholder="e.g. 5"
              keyboardType="number-pad"
            />
            <WrTextField
              label="Seats available"
              value={seats}
              onChangeText={setSeats}
              placeholder="e.g. 3"
              keyboardType="number-pad"
            />
          </View>

          <View style={{ marginTop: Spacing.lg }}>
            <Text style={styles.sectionTitle}>Schedule</Text>

            <View style={styles.quickRow}>
              <Pressable onPress={setToday} style={[styles.quickChip, !isEditing && styles.disabledChip]}>
                <Text style={styles.quickChipText}>Today</Text>
              </Pressable>

              <Pressable onPress={setTomorrow} style={[styles.quickChip, !isEditing && styles.disabledChip]}>
                <Text style={styles.quickChipText}>Tomorrow</Text>
              </Pressable>
            </View>

            <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
            <TextInput
              value={data.date}
              onChangeText={(v) => isEditing && setDraft((p) => ({ ...p, date: v }))}
              placeholder="2026-01-05"
              placeholderTextColor={Colors.muted}
              style={[styles.input, !isEditing && styles.disabledInput]}
              editable={isEditing}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Start time (HH:MM)</Text>
            <TextInput
              value={data.time}
              onChangeText={(v) => isEditing && setDraft((p) => ({ ...p, time: v }))}
              placeholder="08:30"
              placeholderTextColor={Colors.muted}
              style={[styles.input, !isEditing && styles.disabledInput]}
              editable={isEditing}
              autoCapitalize="none"
            />

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Repeat schedule</Text>
            <View style={styles.pills}>
              {(['NONE', 'DAILY', 'WEEKLY', 'CUSTOM'] as RepeatType[]).map((t) => {
                const active = data.repeatType === t;
                const label = t === 'NONE' ? 'No repeat' : t[0] + t.slice(1).toLowerCase();
                return (
                  <Pressable
                    key={t}
                    onPress={() => setRepeatType(t)}
                    style={[styles.pill, active && styles.pillActive, !isEditing && { opacity: 0.6 }]}
                  >
                    <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>

            {data.repeatType === 'CUSTOM' && (
              <>
                <Text style={styles.helper}>Select days</Text>
                <View style={styles.daysRow}>
                  {DAYS.map((d) => {
                    const active = data.repeatDays.includes(d);
                    return (
                      <Pressable
                        key={d}
                        onPress={() => toggleDay(d)}
                        style={[styles.day, active && styles.dayActive, !isEditing && { opacity: 0.6 }]}
                      >
                        <Text style={[styles.dayText, active && styles.dayTextActive]}>{d}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            )}
          </View>

          <View style={{ marginTop: Spacing.lg }}>
            <Text style={styles.sectionTitle}>Car details</Text>

            <Text style={styles.label}>Car make & model</Text>
            <Pressable
              onPress={() => isEditing && setShowCarModal(true)}
              style={[styles.selectBox, !isEditing && styles.disabledInput]}
            >
              <Text style={[Typography.body, { color: Colors.text }]}>{data.carText}</Text>
              <Text style={{ color: Colors.muted }}>▼</Text>
            </Pressable>

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Car registration</Text>
            <TextInput
              value={data.carReg}
              onChangeText={(v) => isEditing && setDraft((p) => ({ ...p, carReg: v }))}
              placeholder="e.g. 241D12345"
              placeholderTextColor={Colors.muted}
              style={[styles.input, !isEditing && styles.disabledInput]}
              editable={isEditing}
              autoCapitalize="characters"
            />

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Car colour</Text>
            <View style={styles.swatchGrid}>
              {COLOR_SWATCHES.map((c) => {
                const selected = data.selectedColor === c.value && !data.customColor;
                const isWhite = c.value.toUpperCase() === '#FFFFFF';
                return (
                  <Pressable
                    key={c.name}
                    onPress={() => onPickSwatch(c.value)}
                    style={[
                      styles.swatchWrap,
                      selected && { borderColor: Colors.primary, borderWidth: 2 },
                      !isEditing && { opacity: 0.6 },
                    ]}
                  >
                    <View
                      style={[
                        styles.swatch,
                        {
                          backgroundColor: c.value,
                          borderColor: isWhite ? Colors.border : 'transparent',
                          borderWidth: isWhite ? 1 : 0,
                        },
                      ]}
                    />
                    <Text style={styles.swatchLabel}>{c.name}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.helper, { marginTop: Spacing.md }]}>Or enter a custom color (hex)</Text>
            <View style={styles.customColorRow}>
              <View
                style={[
                  styles.colorPreview,
                  { backgroundColor: isValidHex(data.customColor) ? data.customColor : data.selectedColor },
                ]}
              />
              <TextInput
                value={data.customColor}
                onChangeText={onCustomColorChange}
                placeholder="#22C55E"
                placeholderTextColor={Colors.muted}
                style={[styles.input, { flex: 1 }, !isEditing && styles.disabledInput]}
                editable={isEditing}
                autoCapitalize="none"
              />
            </View>
          </View>

          <WrButton
            title={isEditing ? 'Publish Ride' : 'Edit Ride'}
            variant={isEditing ? 'primary' : 'secondary'}
            onPress={isEditing ? submit : startEdit}
            disabled={isEditing ? !canSubmit : false}
            style={{ marginTop: Spacing.lg }}
          />
        </WrCard>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Car picker modal */}
      <Modal
        visible={showCarModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCarModal(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowCarModal(false)} />

        <View style={styles.modalSheet}>
          <Text style={Typography.h3}>Select car make & model</Text>

          <TextInput
            value={carSearch}
            onChangeText={setCarSearch}
            placeholder="Search (e.g., tes, bmw, gol)"
            placeholderTextColor={Colors.muted}
            style={[styles.input, { marginTop: Spacing.md }]}
          />

          <FlatList
            style={{ marginTop: Spacing.md }}
            data={filteredCars}
            keyExtractor={(item) => `${item.make}-${item.model}`}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => {
              const label = `${item.make} ${item.model}`;
              return (
                <Pressable onPress={() => pickCar(item)} style={styles.carRow}>
                  <Text style={Typography.body}>{label}</Text>
                </Pressable>
              );
            }}
            ListEmptyComponent={
              <Text style={[Typography.body, { color: Colors.muted, marginTop: 10 }]}>
                No matches. Try a different search.
              </Text>
            }
          />

          <WrButton
            title="Close"
            variant="secondary"
            onPress={() => setShowCarModal(false)}
            style={{ marginTop: Spacing.md }}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg ?? '#fff' },
  content: { padding: Spacing.lg },

  headerRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  sectionTitle: { ...Typography.h3, marginBottom: Spacing.sm },
  label: { ...Typography.body, color: Colors.muted, marginTop: Spacing.sm },

  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: Colors.text,
  },
  disabledInput: { opacity: 0.75 },

  selectBox: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  quickRow: { flexDirection: 'row', gap: 10, marginBottom: Spacing.sm, marginTop: 4 },
  quickChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  disabledChip: { opacity: 0.6 },
  quickChipText: { color: Colors.text, fontWeight: '700' },

  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 10 },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  pillActive: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  pillText: { color: Colors.text, fontWeight: '700' },
  pillTextActive: { color: '#fff', fontWeight: '900' },

  helper: { ...Typography.body, color: Colors.muted, marginTop: 10 },

  daysRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  day: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  dayActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dayText: { fontSize: 12, color: Colors.text, fontWeight: '800' },
  dayTextActive: { color: '#fff' },

  swatchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 10 },
  swatchWrap: {
    width: 78,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  swatch: { width: 26, height: 26, borderRadius: 13 },
  swatchLabel: {
    marginTop: 6,
    fontSize: 11,
    color: Colors.muted,
    fontWeight: '700',
    textAlign: 'center',
  },

  customColorRow: { flexDirection: 'row', gap: 10, alignItems: 'center', marginTop: 8 },
  colorPreview: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#E5E7EB',
  },

  modalOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  modalSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '75%',
    backgroundColor: Colors.card,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  carRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
});
