import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Card, Badge } from '../components/UI';
import { ROLE_COLORS, BookingStatus, COLORS } from '../constants';

export default function HomeScreen({ user, venues, bookings, onTabChange }) {
  const activeBookings  = bookings.filter(b => b.status === BookingStatus.CONFIRMED);
  const pendingBookings = bookings.filter(b => b.status === BookingStatus.PENDING);
  const roleColor       = ROLE_COLORS[user.role];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Stat Cards */}
      <Animatable.View animation="fadeIn" duration={400} style={styles.statsRow}>
        <StatCard label="Venues"    val={String(venues.length)}          color={roleColor} />
        <StatCard label="Confirmed" val={String(activeBookings.length)}  color={COLORS.success} />
        <StatCard label="Pending"   val={String(pendingBookings.length)} color={COLORS.warning} />
      </Animatable.View>

      {/* Live Activity */}
      <Animatable.View animation="fadeIn" duration={500} delay={100}>
        <Text style={styles.sectionTitle}>Live Activity</Text>

        {activeBookings.length > 0 ? (
          activeBookings.map(booking => {
            const venue = venues.find(v => v.id === booking.venueId);
            return (
              <Animatable.View key={booking.id} animation="slideInUp" duration={400}>
                <Card style={styles.activityCard}>
                  <View style={styles.activityRow}>
                    <View style={styles.activityInfo}>
                      <Text style={styles.activityTitle}>{booking.purpose}</Text>
                      <Text style={styles.activityVenue}>{venue?.name}</Text>
                      <Text style={styles.activityTime}>
                        {booking.startTime} – {booking.endTime}
                      </Text>
                    </View>
                    <Badge type="success">Live</Badge>
                  </View>
                </Card>
              </Animatable.View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No active events</Text>
          </View>
        )}
      </Animatable.View>
    </ScrollView>
  );
}

const StatCard = ({ label, val, color }) => (
  <View style={[styles.statCard, { backgroundColor: `${color}15`, borderColor: `${color}30` }]}>
    <Text style={[styles.statLabel, { color }]}>{label}</Text>
    <Text style={[styles.statVal,   { color }]}>{val}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 16, gap: 8 },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    opacity: 0.8,
  },
  statVal: {
    fontSize: 24,
    fontWeight: '900',
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 12,
  },

  activityCard: { marginBottom: 10 },
  activityRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  activityInfo: { flex: 1, marginRight: 12 },
  activityTitle:{ fontSize: 15, fontWeight: '700', color: COLORS.primary },
  activityVenue:{ fontSize: 12, color: COLORS.muted, marginTop: 2 },
  activityTime: { fontSize: 11, color: '#94A3B8', fontWeight: '600', marginTop: 4 },

  emptyState: {
    paddingVertical: 48,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    borderRadius: 20,
  },
  emptyText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});
