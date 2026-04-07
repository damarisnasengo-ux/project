import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Alert,
  TouchableOpacity, Platform,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Picker } from '@react-native-picker/picker';
import { Card, Button, Input } from '../components/UI';
import { COLORS } from '../constants';
import { mockApi } from '../services/mockApi';

export default function BookScreen({ venues, user, onBooked, onNavigateHome }) {
  const [selectedVenue, setSelectedVenue] = useState('');
  const [date,    setDate]    = useState(new Date().toISOString().split('T')[0]);
  const [start,   setStart]   = useState('09:00');
  const [end,     setEnd]     = useState('11:00');
  const [purpose, setPurpose] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success,    setSuccess]    = useState(false);

  const handleBooking = async () => {
    if (!selectedVenue || !purpose.trim()) {
      Alert.alert('Missing Info', 'Please select a venue and enter a purpose.');
      return;
    }
    setSubmitting(true);
    try {
      await mockApi.createBooking(
        { userId: user.id, venueId: selectedVenue, date, startTime: start, endTime: end, purpose, institution: user.institution },
        user.role,
      );
      setSubmitting(false);
      setSuccess(true);
      onBooked();
      setTimeout(() => {
        setSuccess(false);
        onNavigateHome();
      }, 2500);
    } catch (err) {
      Alert.alert('Booking Failed', err.message);
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <View style={styles.successContainer}>
        <Animatable.View animation="bounceIn" duration={600} style={styles.successIcon}>
          <Text style={styles.successCheckmark}>✓</Text>
        </Animatable.View>
        <Animatable.Text animation="fadeInUp" delay={300} style={styles.successTitle}>
          Request Synced
        </Animatable.Text>
        <Animatable.Text animation="fadeInUp" delay={450} style={styles.successSubtitle}>
          Your reservation has been logged into the campus node.
        </Animatable.Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Animatable.Text animation="slideInDown" duration={400} style={styles.title}>
        Reserve Resource
      </Animatable.Text>

      {/* Venue Picker */}
      <View style={styles.pickerWrapper}>
        <Text style={styles.pickerLabel}>Venue Node</Text>
        <View style={styles.pickerBox}>
          <Picker
            selectedValue={selectedVenue}
            onValueChange={setSelectedVenue}
            style={styles.picker}
          >
            <Picker.Item label="Select Target..." value="" color={COLORS.muted} />
            {venues.map(v => (
              <Picker.Item key={v.id} label={v.name} value={v.id} />
            ))}
          </Picker>
        </View>
      </View>

      <Input
        label="Date (YYYY-MM-DD)"
        placeholder="e.g. 2025-07-10"
        value={date}
        onChangeText={setDate}
      />

      <View style={styles.timeRow}>
        <View style={styles.timeCol}>
          <Input label="Start (HH:mm)" placeholder="09:00" value={start} onChangeText={setStart} />
        </View>
        <View style={styles.timeCol}>
          <Input label="End (HH:mm)" placeholder="11:00" value={end} onChangeText={setEnd} />
        </View>
      </View>

      <Input
        label="Session Purpose"
        placeholder="e.g. Unit CCS 412"
        value={purpose}
        onChangeText={setPurpose}
      />

      <Button onPress={handleBooking} disabled={submitting} style={styles.submitBtn}>
        {submitting ? 'Syncing...' : 'Finalize Sync'}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 16, gap: 20 },

  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 8,
  },

  pickerWrapper: { gap: 6 },
  pickerLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  pickerBox: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  picker: {
    height: Platform.OS === 'ios' ? 160 : 52,
    color: COLORS.text,
  },

  timeRow: { flexDirection: 'row', gap: 12 },
  timeCol: { flex: 1 },

  submitBtn: { marginTop: 8 },

  // Success
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
  },
  successIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  successCheckmark: { fontSize: 48, color: '#fff', fontWeight: '900' },
  successTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primary,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
