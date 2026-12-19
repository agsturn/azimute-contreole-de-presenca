import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, TextInput, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography, statusColor, statusLabel } from '../theme/theme';
import { Ionicons } from '@expo/vector-icons';

// ---------- Card ----------
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// ---------- Button ----------
export function Button({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  icon,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const bg =
    variant === 'primary' ? colors.primary :
    variant === 'danger' ? colors.absent :
    variant === 'secondary' ? colors.bgElevated : 'transparent';
  const textColor = variant === 'ghost' ? colors.primary : variant === 'secondary' ? colors.textPrimary : '#fff';
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: bg, opacity: disabled ? 0.5 : 1, borderWidth: variant === 'secondary' ? 1 : 0, borderColor: colors.cardBorder },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icon && <Ionicons name={icon} size={18} color={textColor} />}
          <Text style={[typography.button, { color: textColor }]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ---------- Badge ----------
export function Badge({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'success' | 'info' | 'warning' }) {
  const map = {
    neutral: { bg: colors.bgElevated, fg: colors.textSecondary },
    success: { bg: '#12301D', fg: colors.present },
    info: { bg: '#122036', fg: colors.late },
    warning: { bg: '#332510', fg: colors.justified },
  } as const;
  const c = map[tone];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={{ color: c.fg, fontSize: 12, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}

// ---------- StatusDot + label (para presença) ----------
export function AttendanceTag({ status }: { status: string | null }) {
  if (!status) return <Text style={{ color: colors.textMuted, fontSize: 13 }}>—</Text>;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: statusColor(status) }} />
      <Text style={{ color: statusColor(status), fontWeight: '700', fontSize: 13 }}>{statusLabel(status)}</Text>
    </View>
  );
}

// ---------- Avatar ----------
export function Avatar({ seed, size = 44 }: { seed: string; size?: number }) {
  const hue = Array.from(seed).reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: `hsl(${hue}, 35%, 22%)`,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name="person" size={size * 0.5} color={`hsl(${hue}, 45%, 70%)`} />
    </View>
  );
}

// ---------- SearchBar ----------
export function SearchBar({ value, onChangeText, placeholder = 'Buscar...' }: { value: string; onChangeText: (t: string) => void; placeholder?: string }) {
  return (
    <View style={styles.searchBar}>
      <Ionicons name="search" size={18} color={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={{ flex: 1, color: colors.textPrimary, marginLeft: 8, fontSize: 15 }}
      />
    </View>
  );
}

// ---------- FormField ----------
export function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  multiline,
  keyboardType,
  secureTextEntry,
  rightIcon,
  onRightIconPress,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  error?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  secureTextEntry?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
}) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={[typography.label, { marginBottom: 6 }]}>{label}</Text>
      <View style={[styles.inputWrap, error ? { borderColor: colors.absent } : null, multiline ? { height: 90, alignItems: 'flex-start' } : null]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={[{ flex: 1, color: colors.textPrimary, fontSize: 15, paddingVertical: multiline ? 10 : 0 }]}
          multiline={multiline}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress}>
            <Ionicons name={rightIcon} size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={{ color: colors.absent, fontSize: 12, marginTop: 4 }}>{error}</Text>}
    </View>
  );
}

// ---------- EmptyState ----------
export function EmptyState({ icon = 'file-tray-outline', title, subtitle }: { icon?: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: spacing.xxl }}>
      <Ionicons name={icon} size={40} color={colors.textMuted} />
      <Text style={[typography.h3, { marginTop: spacing.md }]}>{title}</Text>
      {!!subtitle && <Text style={[typography.bodyMuted, { marginTop: 4, textAlign: 'center' }]}>{subtitle}</Text>}
    </View>
  );
}

// ---------- LoadingState ----------
export function LoadingState({ label = 'Carregando...' }: { label?: string }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: spacing.xxl }}>
      <ActivityIndicator color={colors.primary} size="large" />
      <Text style={[typography.bodyMuted, { marginTop: spacing.md }]}>{label}</Text>
    </View>
  );
}

// ---------- Toast simples ----------
export function InlineBanner({ text, tone = 'success' }: { text: string; tone?: 'success' | 'error' }) {
  const bg = tone === 'success' ? '#12301D' : '#331414';
  const fg = tone === 'success' ? colors.present : colors.absent;
  const icon = tone === 'success' ? 'checkmark-circle' : 'alert-circle';
  return (
    <View style={{ backgroundColor: bg, borderRadius: radius.md, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.md }}>
      <Ionicons name={icon as any} size={18} color={fg} />
      <Text style={{ color: fg, fontSize: 13, flex: 1 }}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.md,
  },
  button: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 48,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
});
