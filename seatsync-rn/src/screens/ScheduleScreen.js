import React, { useState, useMemo } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Card, Badge } from '../components/UI';
import { COLORS, ROLE_COLORS, BookingStatus } from '../constants';

export default function ScheduleScreen({ bookings, venues, role }) {
  const roleColor = ROLE_COLORS[role];

  const [selectedDayIndex, setSelectedDayIndex] = useState(() => {
    const day = new Date().getDay();
    return day === 0 ? 0 : day - 1;
  });

  // Build current academic week (Mon–Sat)
  const academicWeek = useMemo(() => {
    const now       = new Date();
    const dayOfWeek = now.getDay();
    const diffToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday    = new Date(now);
    monday.setDate(now.getDate() + diffToMon);

    const labels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return labels.map((label, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return {
        label,
        dateNum: d.getDate(),
        fullISO: d.toISOString().split('T')[0],
        isToday: d.toDateString() === now.toDateString(),
      };
    });
  }, []);

  const dailyBookings = useMemo(() => {
    const targetDate = academicWeek[selectedDayIndex].fullISO;
    return bookings
      .filter(b => b.date === targetDate && b.status === BookingStatus.CONFIRMED)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [bookings, selectedDayIndex, academicWeek]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Campus Plan</Text>
        <Badge type="info">Academic Week</Badge>
      </View>

      {/* Day Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dayRow}
      >
        {academicWeek.map((day, i) => {
          const isActive = i === selectedDayIndex;
          return (
            <TouchableOpacity
              key={day.label}
              onPress={() => setSelectedDayIndex(i)}
              style={[
                styles.dayBtn,
                isActive
                  ? { backgroundColor: roleColor, shadowColor: roleColor }
                  : styles.dayBtnInactive,
              ]}
              activeOpacity={0.8}
            >
              {day.isToday && (
                <View style={styles.todayDot}>
                  <Text style={styles.todayText}>Today</Text>
                </View>
              )}
              <Text style={[styles.dayLabel, isActive ? styles.dayLabelActive : styles.dayLabelInactive]}>
                {day.label}
              </Text>
              <Text style={[styles.dayNum, isActive ? styles.dayNumActive : styles.dayNumInactive]}>
                {day.dateNum}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Timeline */}
      <View style={styles.timeline}>
        <View style={styles.timelineLine} />

        {dailyBookings.length > 0 ? (
          dailyBookings.map((booking, i) => {
            const venue = venues.find(v => v.id === booking.venueId);
            return (
              <Animatable.View
                key={booking.id}
                animation="slideInRight"
                duration={350}
                delay={i * 60}
                style={styles.timelineItem}
              >
                <View style={[styles.timelineDot, { backgroundColor: roleColor }]} />
                <Card style={styles.timelineCard}>
                  <Text style={[styles.timeRange, { color: roleColor }]}>
                    {booking.startTime} – {booking.endTime}
                  </Text>
                  <Text style={styles.timelinePurpose}>{booking.purpose}</Text>
                  <Text style={styles.timelineVenue}>{venue?.name}</Text>
                </Card>
              </Animatable.View>
            );
          })
        ) : (
          <View style={styles.emptyTimeline}>
            <Text style={styles.emptyText}>
              No synced activities for {academicWeek[selectedDayIndex].label}.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 16, paddingBottom: 32 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },

  // Day selector
  dayRow: { gap: 10, paddingBottom: 20, paddingRight: 4 },
  dayBtn: {
    width: 56,
    height: 80,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  dayBtnInactive: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  todayDot: {
    position: 'absolute',
    top: -8,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 99,
  },
  todayText: { fontSize: 7, fontWeight: '900', color: COLORS.primary, textTransform: 'uppercase' },
  dayLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  dayLabelActive:   { color: 'rgba(255,255,255,0.8)' },
  dayLabelInactive: { color: '#94A3B8' },
  dayNum: { fontSize: 18, fontWeight: '900' },
  dayNumActive:   { color: '#fff' },
  dayNumInactive: { color: '#475569' },

  // Timeline
  timeline:     { position: 'relative', marginTop: 8 },
  timelineLine: { position: 'absolute', left: 11, top: 0, bottom: 0, width: 1, backgroundColor: '#E2E8F0' },
  timelineItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20, paddingLeft: 8 },
  timelineDot:  {
    width: 20, height: 20, borderRadius: 10,
    marginRight: 16, marginTop: 16,
    borderWidth: 3, borderColor: '#FFFFD0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineCard: { flex: 1 },
  timeRange:    { fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 4 },
  timelinePurpose: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  timelineVenue:   { fontSize: 12, color: COLORS.muted, marginTop: 2 },

  emptyTimeline: {
    paddingVertical: 64,
    alignItems: 'center',
    paddingLeft: 36,
  },
  emptyText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center',
  },
});
