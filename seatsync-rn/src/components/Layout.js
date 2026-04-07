import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, UserRole } from '../constants';

// ─── Tab definitions ──────────────────────────────────────────────────────────
const getTabsForRole = role => {
  const base = [
    { key: 'home',        label: 'Home',   icon: 'home' },
    { key: 'book',        label: 'Book',   icon: 'plus' },
    { key: 'my-bookings', label: 'Mine',   icon: 'list' },
  ];
  if (role === UserRole.ADMIN) {
    return [
      ...base,
      { key: 'approvals', label: 'Review', icon: 'check' },
      { key: 'payment',   label: 'Pay',    icon: 'card' },
    ];
  }
  return [
    ...base,
    { key: 'schedule', label: 'Plan',  icon: 'calendar' },
    { key: 'profile',  label: 'You',   icon: 'person' },
  ];
};

// ─── SVG-free icon set using text/emoji glyphs ────────────────────────────────
const TabIcon = ({ icon, color, size = 20 }) => {
  const icons = {
    home:     '⌂',
    plus:     '+',
    list:     '≡',
    check:    '✓',
    card:     '▭',
    calendar: '▦',
    person:   '◯',
  };
  return (
    <Text style={{ fontSize: size, color, lineHeight: size + 4, fontWeight: '700' }}>
      {icons[icon] || '•'}
    </Text>
  );
};

// ─── AppLayout ────────────────────────────────────────────────────────────────
export const AppLayout = ({
  children,
  activeTab,
  onTabChange,
  role,
  userName,
  darkMode,
  onToggleDarkMode,
}) => {
  const insets     = useSafeAreaInsets();
  const roleColor  = ROLE_COLORS[role];
  const tabs       = getTabsForRole(role);
  const initials   = userName.split(' ').map(n => n[0]).join('');

  const bg      = darkMode ? COLORS.darkBackground : COLORS.background;
  const headerBg= darkMode ? 'rgba(2,16,25,0.95)' : 'rgba(255,255,255,0.85)';
  const navBg   = darkMode ? 'rgba(2,16,25,0.95)' : 'rgba(255,255,255,0.9)';
  const textCol = darkMode ? COLORS.darkText : COLORS.text;

  return (
    <View style={[styles.root, { backgroundColor: bg, paddingTop: insets.top }]}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      {/* ── Header ─────────────────────────────────────────────── */}
      <View style={[styles.header, { backgroundColor: headerBg }]}>
        {/* Brand row */}
        <View style={styles.brandRow}>
          <View style={[styles.brandIcon, { backgroundColor: roleColor }]}>
            <Text style={styles.brandIconText}>⊟</Text>
          </View>
          <View>
            <Text style={[styles.brandName, { color: darkMode ? '#F1F5F9' : COLORS.primary }]}>
              SEATSYNC
            </Text>
            <Text style={styles.brandSub}>Campus Venue System</Text>
          </View>

          {/* Dark mode toggle */}
          <TouchableOpacity
            onPress={onToggleDarkMode}
            style={[styles.themeBtn, { backgroundColor: darkMode ? '#1E293B' : 'rgba(255,255,255,0.6)' }]}
          >
            <Text style={{ fontSize: 16 }}>{darkMode ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>

        {/* User row */}
        <View style={styles.userRow}>
          <View style={[styles.avatar, { backgroundColor: `${roleColor}25` }]}>
            <Text style={[styles.avatarInitials, { color: roleColor }]}>{initials}</Text>
          </View>
          <View>
            <Text style={[styles.userName, { color: darkMode ? '#F1F5F9' : COLORS.primary }]}>
              {userName}
            </Text>
            <View style={styles.roleRow}>
              <View style={[styles.roleDot, { backgroundColor: roleColor }]} />
              <Text style={styles.roleLabel}>{role}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ── Main content ──────────────────────────────────────── */}
      <View style={styles.main}>
        {children}
      </View>

      {/* ── Bottom nav ───────────────────────────────────────── */}
      <View
        style={[
          styles.nav,
          {
            backgroundColor: navBg,
            paddingBottom: Math.max(insets.bottom, 8),
            borderTopColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
          },
        ]}
      >
        {tabs.map(tab => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => onTabChange(tab.key)}
              style={styles.navBtn}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.navIconWrap,
                  isActive && {
                    backgroundColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.7)',
                    borderWidth: 1,
                    borderColor: `${roleColor}40`,
                  },
                ]}
              >
                <TabIcon
                  icon={tab.icon}
                  color={isActive ? roleColor : darkMode ? '#64748B' : '#94A3B8'}
                />
              </View>
              <Text
                style={[
                  styles.navLabel,
                  { color: isActive ? roleColor : darkMode ? '#64748B' : '#94A3B8' },
                  isActive && { opacity: 1 },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.04)',
    zIndex: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  brandIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandIconText: { fontSize: 18, color: '#fff', fontWeight: '700' },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
  brandSub: {
    fontSize: 9,
    color: '#94A3B8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 2,
  },
  themeBtn: {
    marginLeft: 'auto',
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 16,
    fontWeight: '800',
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  roleLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // Main
  main: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // Nav
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  navBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  navIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
