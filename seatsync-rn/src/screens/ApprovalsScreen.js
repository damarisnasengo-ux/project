import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Card, Badge, Button } from '../components/UI';
import { COLORS, BookingStatus, UserRole } from '../constants';

export default function ApprovalsScreen({ bookings, venues, onApprove, onReject }) {
  const pending = bookings.filter(b => b.status === BookingStatus.PENDING);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animatable.Text animation="fadeIn" duration={400} style={styles.title}>
        Pending Requests
      </Animatable.Text>

      {pending.length === 0 ? (
        <Animatable.View animation="fadeIn" style={styles.emptyState}>
          <Text style={styles.emptyText}>Queue Cleared</Text>
        </Animatable.View>
      ) : (
        pending.map((booking, i) => {
          const venue = venues.find(v => v.id === booking.venueId);
          return (
            <Animatable.View
              key={booking.id}
              animation="slideInUp"
              duration={350}
              delay={i * 60}
            >
              <Card role={UserRole.ADMIN} style={styles.approvalCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardInfo}>
                    <Text style={styles.purpose}>{booking.purpose}</Text>
                    <Text style={styles.venueName}>{venue?.name}</Text>
                  </View>
                  <Badge type="warning">Pending</Badge>
                </View>

                <View style={styles.timeRow}>
                  <Text style={styles.timeMeta}>
                    {booking.date}  •  {booking.startTime} – {booking.endTime}
                  </Text>
                </View>

                <View style={styles.actionRow}>
                  <Button
                    onPress={() => onApprove(booking.id)}
                    style={styles.actionBtn}
                  >
                    Approve
                  </Button>
                  <Button
                    onPress={() => onReject(booking.id)}
                    variant="outline"
                    style={styles.actionBtn}
                  >
                    Reject
                  </Button>
                </View>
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

  approvalCard: { marginBottom: 0 },
  cardHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  cardInfo:     { flex: 1, marginRight: 12 },

  purpose:   { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  venueName: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
  timeRow:   { marginBottom: 16 },
  timeMeta:  { fontSize: 10, color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },

  actionRow:  { flexDirection: 'row', gap: 12 },
  actionBtn:  { flex: 1, paddingVertical: 10 },

  emptyState: {
    paddingVertical: 80,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    borderRadius: 24,
    marginTop: 16,
  },
  emptyText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
});
