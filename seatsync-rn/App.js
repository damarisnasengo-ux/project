import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';

import { AppLayout } from './src/components/Layout';
import { Button, Input } from './src/components/UI';
import HomeScreen      from './src/screens/HomeScreen';
import BookScreen      from './src/screens/BookScreen';
import MyBookingsScreen from './src/screens/MyBookingsScreen';
import ApprovalsScreen  from './src/screens/ApprovalsScreen';
import ScheduleScreen   from './src/screens/ScheduleScreen';
import PaymentScreen    from './src/screens/PaymentScreen';
import ProfileScreen    from './src/screens/ProfileScreen';

import {
  COLORS,
  ROLE_COLORS,
  MOCK_USERS,
  INSTITUTIONS,
  SUBSCRIPTION_TIERS,
  BookingStatus,
  UserRole,
} from './src/constants';
import { mockApi } from './src/services/mockApi';

const { width } = Dimensions.get('window');

// ─── Splash Screen ────────────────────────────────────────────────────────────
function SplashScreen() {
  return (
    <View style={splashStyles.container}>
      <Animatable.View animation="bounceIn" duration={800} style={splashStyles.iconWrap}>
        <Text style={splashStyles.iconText}>⊟</Text>
      </Animatable.View>
      <Animatable.View animation="fadeInUp" delay={400} duration={600} style={splashStyles.textWrap}>
        <Text style={splashStyles.title}>SEATSYNC</Text>
        <Text style={splashStyles.subtitle}>Campus Intelligence</Text>
      </Animatable.View>
    </View>
  );
}

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  iconWrap: {
    width: 96,
    height: 96,
    backgroundColor: '#fff',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  iconText:  { fontSize: 48, color: COLORS.primary },
  textWrap:  { alignItems: 'center', gap: 6 },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.accent,
    letterSpacing: 6,
    textTransform: 'uppercase',
  },
});

// ─── Role quick-link badge ────────────────────────────────────────────────────
const RoleBadge = ({ email, label, color, onPress }) => (
  <TouchableOpacity
    onPress={() => onPress(email)}
    activeOpacity={0.8}
    style={[loginStyles.roleBadge, { borderColor: color, backgroundColor: `${color}12` }]}
  >
    <Text style={[loginStyles.roleBadgeText, { color }]}>{label}</Text>
  </TouchableOpacity>
);

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ darkMode, onToggleDarkMode, onLogin }) {
  const [email,               setEmail]               = useState('james@campus.edu');
  const [password,            setPassword]            = useState('password');
  const [selectedInstitution, setSelectedInstitution] = useState(INSTITUTIONS[0].id);

  const handleLogin = () => {
    const userMatch = MOCK_USERS.find(u => u.email === email.trim().toLowerCase());
    if (userMatch) {
      onLogin({ ...userMatch, institution: selectedInstitution });
    } else {
      Alert.alert('Login Failed', 'User not found. Try one of the quick-links below.');
    }
  };

  const bg       = darkMode ? COLORS.darkBackground : COLORS.background;
  const textColor= darkMode ? COLORS.darkText        : COLORS.text;

  return (
    <ScrollView
      style={[loginStyles.container, { backgroundColor: bg }]}
      contentContainerStyle={loginStyles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Theme toggle */}
      <View style={loginStyles.themeRow}>
        <TouchableOpacity
          onPress={onToggleDarkMode}
          style={[loginStyles.themeBtn, { backgroundColor: darkMode ? '#1E293B' : 'rgba(255,255,255,0.6)' }]}
        >
          <Text style={{ fontSize: 18 }}>{darkMode ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      {/* Brand */}
      <Animatable.View animation="fadeInDown" duration={500} style={loginStyles.brand}>
        <Text style={loginStyles.brandTitle}>
          Seat<Text style={{ color: COLORS.accent }}>Sync</Text>
        </Text>
        <Text style={loginStyles.brandSub}>Institutional Venue Management</Text>
      </Animatable.View>

      {/* Form */}
      <Animatable.View animation="fadeInUp" delay={200} duration={500} style={loginStyles.form}>
        <Input
          label="Email Address"
          placeholder="james@campus.edu"
          type="email"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          label="Password"
          placeholder="••••••••"
          type="password"
          value={password}
          onChangeText={setPassword}
        />

        {/* Institution selector */}
        <View style={loginStyles.instWrapper}>
          <Text style={loginStyles.instLabel}>Institution</Text>
          <View style={loginStyles.instRow}>
            {INSTITUTIONS.map(inst => {
              const isSelected = selectedInstitution === inst.id;
              return (
                <TouchableOpacity
                  key={inst.id}
                  onPress={() => setSelectedInstitution(inst.id)}
                  style={[
                    loginStyles.instBtn,
                    isSelected && loginStyles.instBtnActive,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={[loginStyles.instBtnText, isSelected && loginStyles.instBtnTextActive]}>
                    {inst.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Button onPress={handleLogin} style={loginStyles.submitBtn}>
          Sign In to {INSTITUTIONS.find(i => i.id === selectedInstitution)?.name}
        </Button>
      </Animatable.View>

      {/* Dev quick-links */}
      <Animatable.View animation="fadeIn" delay={400} style={loginStyles.quickLinks}>
        <Text style={loginStyles.quickLinksTitle}>Development Role Quick-Links</Text>
        <View style={loginStyles.quickLinksGrid}>
          <RoleBadge email="admin@campus.edu"  label="Admin"     color={ROLE_COLORS.ADMIN}     onPress={setEmail} />
          <RoleBadge email="james@campus.edu"  label="Lecturer"  color={ROLE_COLORS.LECTURER}  onPress={setEmail} />
          <RoleBadge email="sarah@student.edu" label="Class Rep" color={ROLE_COLORS.CLASS_REP} onPress={setEmail} />
          <RoleBadge email="mark@student.edu"  label="Student"   color={ROLE_COLORS.STUDENT}   onPress={setEmail} />
        </View>
      </Animatable.View>
    </ScrollView>
  );
}

const loginStyles = StyleSheet.create({
  container: { flex: 1 },
  content:   { padding: 28, gap: 24, paddingBottom: 48 },

  themeRow: { alignItems: 'flex-end' },
  themeBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brand:      { marginTop: 12, gap: 8 },
  brandTitle: { fontSize: 36, fontWeight: '900', color: COLORS.primary, letterSpacing: -1 },
  brandSub:   { fontSize: 13, color: COLORS.muted, fontWeight: '500' },

  form:        { gap: 18 },
  submitBtn:   { marginTop: 8 },

  instWrapper: { gap: 8 },
  instLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  instRow:       { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  instBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  instBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  instBtnText:       { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  instBtnTextActive: { color: '#fff' },

  quickLinks: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    gap: 12,
  },
  quickLinksTitle: {
    fontSize: 9,
    fontWeight: '900',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
  },
  quickLinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  roleBadge: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    minWidth: (width - 100) / 2 - 8,
    alignItems: 'center',
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [showSplash,   setShowSplash]   = useState(true);
  const [currentUser,  setCurrentUser]  = useState(null);
  const [activeTab,    setActiveTab]    = useState('home');
  const [venues,       setVenues]       = useState([]);
  const [bookings,     setBookings]     = useState([]);
  const [loading,      setLoading]      = useState(false);
  const [darkMode,     setDarkMode]     = useState(false);

  const [subscription, setSubscription] = useState({
    tierId: 'blueprint',
    status: 'ACTIVE',
    startDate: '2023-10-26',
    expiryDate: '2025-10-26',
    amountPaid: 400000,
  });

  const [paymentHistory, setPaymentHistory] = useState([
    { id: 'PAY-8821', date: '2024-10-26', amount: 400000, tierName: 'Institutional Blueprint', status: 'COMPLETED' },
    { id: 'PAY-1102', date: '2023-04-26', amount: 80000,  tierName: 'Department Pilot',        status: 'COMPLETED' },
  ]);

  // ── Load saved theme ──────────────────────────────────────────────────────
  useEffect(() => {
    AsyncStorage.getItem('seatsync_theme').then(saved => {
      if (saved === 'dark') setDarkMode(true);
    });
  }, []);

  // ── Persist theme ─────────────────────────────────────────────────────────
  useEffect(() => {
    AsyncStorage.setItem('seatsync_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // ── Splash timer ─────────────────────────────────────────────────────────
  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(t);
  }, []);

  // ── Fetch data after login ─────────────────────────────────────────────────
  const initData = useCallback(async () => {
    if (!currentUser) return;
    setLoading(true);
    const [vData, bData] = await Promise.all([
      mockApi.fetchVenues(),
      mockApi.fetchBookings(),
    ]);

    const filteredVenues = vData.filter(v => v.institution === currentUser.institution);
    const filteredBookings = bData.filter(b => {
      const v = vData.find(venue => venue.id === b.venueId);
      return v?.institution === currentUser.institution;
    });

    setVenues(filteredVenues);
    setBookings(filteredBookings);
    setLoading(false);
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) initData();
  }, [currentUser, initData]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleLogin        = user => { setCurrentUser(user); setActiveTab('home'); };
  const handleLogout       = ()   => { setCurrentUser(null); setActiveTab('home'); };
  const toggleDarkMode     = ()   => setDarkMode(prev => !prev);

  const handleApprove = async id => {
    await mockApi.updateBookingStatus(id, BookingStatus.CONFIRMED);
    initData();
  };

  const handleReject = async id => {
    await mockApi.updateBookingStatus(id, BookingStatus.CANCELLED);
    initData();
  };

  const handleCancel = async id => {
    await mockApi.updateBookingStatus(id, BookingStatus.CANCELLED);
    initData();
  };

  const handleRenew = tier => {
    setLoading(true);
    setTimeout(() => {
      const today  = new Date();
      const expiry = new Date();
      expiry.setMonth(today.getMonth() + tier.durationMonths);

      setSubscription({
        tierId:      tier.id,
        status:      'ACTIVE',
        startDate:   today.toISOString().split('T')[0],
        expiryDate:  expiry.toISOString().split('T')[0],
        amountPaid:  tier.price,
      });

      setPaymentHistory(prev => [
        {
          id:       `PAY-${Math.floor(Math.random() * 9000) + 1000}`,
          date:     today.toISOString().split('T')[0],
          amount:   tier.price,
          tierName: tier.name,
          status:   'COMPLETED',
        },
        ...prev,
      ]);

      setLoading(false);
      Alert.alert('Success', `${tier.name} activated successfully!`);
    }, 1500);
  };

  // ── Render splash ─────────────────────────────────────────────────────────
  if (showSplash) return <SafeAreaProvider><SplashScreen /></SafeAreaProvider>;

  // ── Render login ──────────────────────────────────────────────────────────
  if (!currentUser) {
    return (
      <SafeAreaProvider>
        <LoginScreen
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogin={handleLogin}
        />
      </SafeAreaProvider>
    );
  }

  // ── Render main app ───────────────────────────────────────────────────────
  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            user={currentUser}
            venues={venues}
            bookings={bookings}
            onApprove={handleApprove}
            onReject={handleReject}
            onTabChange={setActiveTab}
          />
        );
      case 'book':
        return (
          <BookScreen
            venues={venues}
            bookings={bookings}
            user={currentUser}
            onBooked={initData}
            onNavigateHome={() => setActiveTab('home')}
          />
        );
      case 'my-bookings':
        return (
          <MyBookingsScreen
            user={currentUser}
            venues={venues}
            bookings={bookings}
            onCancel={handleCancel}
          />
        );
      case 'approvals':
        return currentUser.role === UserRole.ADMIN ? (
          <ApprovalsScreen
            bookings={bookings}
            venues={venues}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        ) : null;
      case 'payment':
        return currentUser.role === UserRole.ADMIN ? (
          <PaymentScreen
            subscription={subscription}
            onRenew={handleRenew}
            history={paymentHistory}
          />
        ) : null;
      case 'schedule':
        return (
          <ScheduleScreen
            bookings={bookings}
            venues={venues}
            role={currentUser.role}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={currentUser}
            onLogout={handleLogout}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaProvider>
      <AppLayout
        role={currentUser.role}
        userName={currentUser.name}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      >
        {renderScreen()}
      </AppLayout>
    </SafeAreaProvider>
  );
}
