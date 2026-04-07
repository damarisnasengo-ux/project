import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Card, Badge } from '../components/UI';
import { COLORS, BookingStatus } from '../constants';

export default function MyBookingsScreen({ user, venues, bookings, onCancel }) {
  const userBookings = bookings
    .filter(b => b.userId === user.id)
    .slice()
    .reverse();

  const handleCancelPress = id => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No',  style: 'cancel' },
        { text: 'Yes', style: 'destructive', onPress: () => onCancel(id) },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animatable.Text animation="fadeIn" duration={400} style={styles.title}>
        Personal Ledger
      </Animatable.Text>

      {userBookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No Bookings Yet</Text>
        </View>
      ) : (
        userBookings.map((booking, i) => {
          const venue      = venues.find(v => v.id === booking.venueId);
          const badgeType  = booking.status === BookingStatus.CONFIRMED ? 'success' : 'warning';
          const isCancelled = booking.status === BookingStatus.CANCELLED;

          return (
            <Animatable.View
              key={booking.id}
              animation="slideInUp"
              duration={350}
              delay={i * 50}
            >
              <Card role={user.role} style={styles.bookingCard}>
                <View style={styles.bookingRow}>
                  <View style={styles.bookingInfo}>
                    <Text style={styles.bookingPurpose}>{booking.purpose}</Text>
                    <Text style={styles.bookingVenue}>{venue?.name}</Text>
                    <Text style={styles.bookingMeta}>
                      {booking.date}  •  {booking.startTime}
                    </Text>
                  </View>
                  <Badge type={isCancelled ? 'danger' : badgeType}>
                    {booking.status}
                  </Badge>
                </View>

                {!isCancelled && (
                  <TouchableOpacity
                    onPress={() => handleCancelPress(booking.id)}
                    style={styles.cancelBtn}
                  >
                    <Text style={styles.cancelText}>Cancel Request</Text>
                  </TouchableOpacity>
                )}
              </Card>
            </Animatable.View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 16, gap: 12 },

  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 8,
  },

  bookingCard: { marginBottom: 0 },
  bookingRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  bookingInfo: { flex: 1, marginRight: 12 },
  bookingPurpose: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  bookingVenue:   { fontSize: 12, color: COLORS.muted, marginTop: 4 },
  bookingMeta:    { fontSize: 10, color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase', marginTop: 8 },

  cancelBtn: { marginTop: 12 },
  cancelText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#F43F5E',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  emptyState: {
    paddingVertical: 64,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    borderRadius: 20,
    marginTop: 16,
  },
  emptyText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});
