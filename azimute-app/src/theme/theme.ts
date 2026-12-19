// Design system do Azimute
// Base: tema escuro do PDF 2 (mais moderno) + riqueza de dados/campos do PDF 1
// Verde é a identidade do escotismo (lenço, distintivos) — não é um acidente de "IA genérica",
// é o significante visual do domínio (trilha, mata, azimute/bússola).

export const colors = {
  bg: '#121712',
  bgElevated: '#1B211B',
  card: '#1E241E',
  cardBorder: '#2A322A',
  textPrimary: '#F3F5F2',
  textSecondary: '#9BA69B',
  textMuted: '#6E786E',
  primary: '#2FA84F',
  primaryDark: '#1F7A38',
  primaryMuted: '#1B3322',
  present: '#33C46A',
  absent: '#E5484D',
  late: '#3B82F6',
  justified: '#E8A33D',
  divider: '#262E26',
  overlay: 'rgba(0,0,0,0.6)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '700' as const, color: colors.textPrimary },
  h2: { fontSize: 20, fontWeight: '700' as const, color: colors.textPrimary },
  h3: { fontSize: 17, fontWeight: '600' as const, color: colors.textPrimary },
  body: { fontSize: 15, fontWeight: '400' as const, color: colors.textPrimary },
  bodyMuted: { fontSize: 13, fontWeight: '400' as const, color: colors.textSecondary },
  label: { fontSize: 12, fontWeight: '600' as const, color: colors.textSecondary },
  button: { fontSize: 16, fontWeight: '700' as const, color: '#FFFFFF' },
};

export const statusColor = (status: string) => {
  switch (status) {
    case 'presente': return colors.present;
    case 'ausente': return colors.absent;
    case 'atrasado': return colors.late;
    case 'justificada': return colors.justified;
    default: return colors.textMuted;
  }
};

export const statusLabel = (status: string) => {
  switch (status) {
    case 'presente': return 'Presente';
    case 'ausente': return 'Ausente';
    case 'atrasado': return 'Atrasado';
    case 'justificada': return 'Aus. justificada';
    default: return 'Sem registro';
  }
};
