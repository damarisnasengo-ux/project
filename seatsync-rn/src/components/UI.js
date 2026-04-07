import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
} from 'react-native';
import { COLORS, ROLE_COLORS } from '../constants';

// ─── Card ────────────────────────────────────────────────────────────────────
export const Card = ({ children, style, onPress, role }) => {
  const roleColor = role ? ROLE_COLORS[role] : null;

  const containerStyle = [
    styles.card,
    role ? { borderLeftColor: roleColor, borderLeftWidth: 4 } : null,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} style={containerStyle} activeOpacity={0.85}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={containerStyle}>{children}</View>;
};

// ─── Button ──────────────────────────────────────────────────────────────────
export const Button = ({ children, variant = 'primary', style, onPress, disabled }) => {
  const variantStyles = {
    primary: { backgroundColor: COLORS.primary },
    secondary: { backgroundColor: COLORS.accent },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: COLORS.primary,
    },
    ghost: { backgroundColor: 'transparent' },
  };

  const textStyles = {
    primary:   { color: '#fff' },
    secondary: { color: COLORS.primary },
    outline:   { color: COLORS.primary },
    ghost:     { color: COLORS.muted },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.button, variantStyles[variant], disabled && styles.buttonDisabled, style]}
    >
      <Text style={[styles.buttonText, textStyles[variant]]}>{children}</Text>
    </TouchableOpacity>
  );
};

// ─── Input ───────────────────────────────────────────────────────────────────
export const Input = ({ label, placeholder, type, value, onChangeText, icon, style }) => {
  const isPassword = type === 'password';

  return (
    <View style={[styles.inputWrapper, style]}>
      {label ? <Text style={styles.inputLabel}>{label}</Text> : null}
      <View style={styles.inputRow}>
        {icon ? <View style={styles.inputIcon}>{icon}</View> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.muted}
          secureTextEntry={isPassword}
          keyboardType={type === 'email' ? 'email-address' : 'default'}
          style={[styles.textInput, icon ? { paddingLeft: 40 } : null]}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
};

// ─── Badge ───────────────────────────────────────────────────────────────────
export const Badge = ({ children, type = 'info', role }) => {
  const roleColor = role ? ROLE_COLORS[role] : null;

  const badgeColors = {
    success: { bg: '#ECFDF5', text: '#059669', border: '#A7F3D0' },
    warning: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
    danger:  { bg: '#FFF1F2', text: '#E11D48', border: '#FECDD3' },
    info:    { bg: '#F0F9FF', text: '#0284C7', border: '#BAE6FD' },
    role:    { bg: roleColor ? `${roleColor}20` : '#F0F9FF', text: roleColor || '#0284C7', border: roleColor ? `${roleColor}40` : '#BAE6FD' },
  };

  const colors = badgeColors[type] || badgeColors.info;

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg, borderColor: colors.border }]}>
      <Text style={[styles.badgeText, { color: colors.text }]}>
        {typeof children === 'string' ? children.toUpperCase() : children}
      </Text>
    </View>
  );
};

// ─── Avatar ──────────────────────────────────────────────────────────────────
export const Avatar = ({ src, size = 'md', role }) => {
  const sizes = { sm: 32, md: 48, lg: 80 };
  const dim = sizes[size] || 48;
  const roleColor = role ? ROLE_COLORS[role] : COLORS.muted;
  const uri = src || `https://ui-avatars.com/api/?name=User&background=random&size=${dim * 2}`;

  return (
    <View
      style={[
        styles.avatarWrapper,
        { width: dim, height: dim, borderRadius: dim * 0.3, borderColor: roleColor },
      ]}
    >
      <Image
        source={{ uri }}
        style={{ width: dim, height: dim, borderRadius: dim * 0.3 }}
        resizeMode="cover"
      />
    </View>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // Card
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },

  // Button
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Input
  inputWrapper: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  inputRow: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  textInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: COLORS.text,
  },

  // Badge
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  // Avatar
  avatarWrapper: {
    overflow: 'hidden',
    borderWidth: 2,
    backgroundColor: '#E2E8F0',
  },
});
