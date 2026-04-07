import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Avatar, Badge, Button } from '../components/UI';
import { COLORS } from '../constants';

export default function ProfileScreen({ user, onLogout }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animatable.View animation="fadeIn" duration={500} style={styles.profileSection}>
        <Avatar src={user.avatar} size="lg" role={user.role} />

        <Animatable.Text animation="fadeInUp" delay={100} style={styles.userName}>
          {user.name}
        </Animatable.Text>
        <Animatable.Text animation="fadeInUp" delay={150} style={styles.userEmail}>
          {user.email}
        </Animatable.Text>

        <Animatable.View animation="fadeInUp" delay={200}>
          <Badge type="role" role={user.role}>{user.role}</Badge>
        </Animatable.View>
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={300} style={styles.infoCard}>
        <InfoRow label="Institution" value={user.institution?.toUpperCase()} />
        <InfoRow label="User ID"     value={user.id} />
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={400}>
        <Button
          onPress={onLogout}
          variant="outline"
          style={styles.logoutBtn}
        >
          Sign Out
        </Button>
      </Animatable.View>
    </ScrollView>
  );
}

const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 24, gap: 20 },

  profileSection: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  userName:  { fontSize: 24, fontWeight: '800', color: COLORS.primary, textAlign: 'center', marginTop: 8 },
  userEmail: { fontSize: 14, color: COLORS.muted, textAlign: 'center' },

  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  infoLabel: { fontSize: 11, fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 },
  infoValue: { fontSize: 13, fontWeight: '700', color: COLORS.text },

  logoutBtn: {
    borderColor: '#F43F5E',
  },
});
