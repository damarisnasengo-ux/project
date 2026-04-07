import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Card, Button } from '../components/UI';
import { COLORS, SUBSCRIPTION_TIERS } from '../constants';

export default function PaymentScreen({ subscription, onRenew, history }) {
  const [selectedTierId, setSelectedTierId] = useState(subscription.tierId);
  const currentTier = SUBSCRIPTION_TIERS.find(t => t.id === subscription.tierId);

  const daysLeft = useMemo(() => {
    const today  = new Date();
    const expiry = new Date(subscription.expiryDate);
    const diff   = expiry.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 3600 * 24)));
  }, [subscription.expiryDate]);

  const progress = useMemo(() => {
    const totalDays = 180;
    return Math.min(1, Math.max(0, daysLeft / totalDays));
  }, [daysLeft]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Animatable.View animation="fadeIn" duration={400}>
        <Text style={styles.pageTitle}>Node Billing</Text>
        <Text style={styles.pageSubtitle}>Institutional Subscriptions</Text>
      </Animatable.View>

      {/* Current Plan Card */}
      <Animatable.View animation="slideInUp" duration={400} delay={100} style={styles.planCard}>
        <View style={styles.planCardTop}>
          <View>
            <Text style={styles.planCardLabel}>Active Package</Text>
            <Text style={styles.planCardName}>{currentTier?.name}</Text>
          </View>
          <Text style={styles.planCardPrice}>KES {currentTier?.price.toLocaleString()}</Text>
        </View>

        <View style={styles.licenseBox}>
          <View style={styles.licenseRow}>
            <Text style={styles.licenseLabel}>License Status</Text>
            <Text style={styles.daysLeft}>{daysLeft} Days Left</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
          </View>
        </View>
      </Animatable.View>

      {/* Renewal Tiers */}
      <Text style={styles.sectionTitle}>Select Renewal Package</Text>
      {SUBSCRIPTION_TIERS.map((tier, i) => {
        const isSelected = selectedTierId === tier.id;
        return (
          <Animatable.View key={tier.id} animation="fadeInUp" duration={350} delay={200 + i * 80}>
            <TouchableOpacity
              onPress={() => setSelectedTierId(tier.id)}
              activeOpacity={0.85}
              style={[styles.tierCard, isSelected && styles.tierCardSelected]}
            >
              <View style={styles.tierRow}>
                <View>
                  <Text style={styles.tierName}>{tier.name}</Text>
                  <Text style={styles.tierDuration}>{tier.durationMonths} Months Access</Text>
                </View>
                <Text style={styles.tierPrice}>KES {tier.price.toLocaleString()}</Text>
              </View>

              {tier.isPopular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Popular</Text>
                </View>
              )}

              {isSelected && (
                <Button onPress={() => onRenew(tier)} style={styles.renewBtn}>
                  Renew Package
                </Button>
              )}
            </TouchableOpacity>
          </Animatable.View>
        );
      })}

      {/* Payment Ledger */}
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Payment Ledger</Text>
      {history.map((record, i) => (
        <Animatable.View key={record.id} animation="fadeIn" duration={300} delay={100 + i * 50}>
          <View style={styles.ledgerRow}>
            <View>
              <Text style={styles.ledgerTier}>{record.tierName}</Text>
              <Text style={styles.ledgerDate}>{record.date}</Text>
            </View>
            <Text style={styles.ledgerAmount}>KES {record.amount.toLocaleString()}</Text>
          </View>
        </Animatable.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingVertical: 16, paddingBottom: 40, gap: 16 },

  pageTitle:    { fontSize: 26, fontWeight: '900', color: COLORS.primary, letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 10, fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 2, marginTop: 4 },

  // Plan card
  planCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  planCardTop:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  planCardLabel:  { fontSize: 9, fontWeight: '900', color: `${COLORS.accent}CC`, textTransform: 'uppercase', letterSpacing: 3 },
  planCardName:   { fontSize: 22, fontWeight: '900', color: COLORS.accent, marginTop: 4 },
  planCardPrice:  { fontSize: 22, fontWeight: '900', color: '#fff' },
  licenseBox:     { backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  licenseRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  licenseLabel:   { fontSize: 10, fontWeight: '900', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 2 },
  daysLeft:       { fontSize: 14, fontWeight: '900', color: COLORS.accent },
  progressTrack:  { height: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden' },
  progressBar:    { height: '100%', backgroundColor: COLORS.accent, borderRadius: 99 },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },

  // Tier cards
  tierCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#F1F5F9',
    padding: 20,
  },
  tierCardSelected: {
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  tierRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tierName:      { fontSize: 17, fontWeight: '900', color: COLORS.primary },
  tierDuration:  { fontSize: 10, fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', marginTop: 2 },
  tierPrice:     { fontSize: 17, fontWeight: '900', color: COLORS.secondary },
  popularBadge:  { alignSelf: 'flex-start', backgroundColor: `${COLORS.accent}40`, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99, marginTop: 8 },
  popularText:   { fontSize: 9, fontWeight: '900', color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 1 },
  renewBtn:      { marginTop: 16 },

  // Ledger
  ledgerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  ledgerTier:   { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  ledgerDate:   { fontSize: 10, fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', marginTop: 2 },
  ledgerAmount: { fontSize: 14, fontWeight: '900', color: COLORS.text },
});
