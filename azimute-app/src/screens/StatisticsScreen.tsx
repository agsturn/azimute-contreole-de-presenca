import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Card } from '../components/ui';
import { useApp } from '../context/AppContext';

function ProgressBar({ pct, color = colors.primary }: { pct: number; color?: string }) {
  return (
    <View style={{ height: 8, backgroundColor: colors.bgElevated, borderRadius: 4, overflow: 'hidden', marginTop: 6 }}>
      <View style={{ width: `${Math.min(pct, 100)}%`, height: '100%', backgroundColor: pct < 70 ? colors.justified : color }} />
    </View>
  );
}

export default function StatisticsScreen() {
  const { statsGerais, presencas, membros, statsDoMembro } = useApp();
  const { frequenciaGeral, porSecao } = statsGerais();

  const totalPresencas = presencas.filter(p => p.status === 'presente').length;
  const totalAusencias = presencas.filter(p => p.status === 'ausente').length;

  const individual = membros
    .map(m => ({ m, s: statsDoMembro(m.id) }))
    .sort((a, b) => b.s.frequencia - a.s.frequencia);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={[typography.h1, { marginBottom: spacing.lg }]}>Estatísticas</Text>

      <Card>
        <Text style={typography.bodyMuted}>Frequência geral</Text>
        <Text style={[typography.h1, { color: colors.primary, marginTop: 4 }]}>{frequenciaGeral}%</Text>
        <ProgressBar pct={frequenciaGeral} />
      </Card>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Card style={{ flex: 1 }}>
          <Text style={typography.bodyMuted}>Total de registros</Text>
          <Text style={typography.h2}>{presencas.length}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={typography.bodyMuted}>Presenças</Text>
          <Text style={[typography.h2, { color: colors.present }]}>{totalPresencas}</Text>
        </Card>
      </View>

      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>Frequência por seção</Text>
      <Card>
        {porSecao.map((s, idx) => (
          <View key={s.secao} style={{ marginTop: idx === 0 ? 0 : spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={typography.body}>{s.secao}</Text>
              <Text style={{ color: s.pct < 70 ? colors.justified : colors.primary, fontWeight: '700' }}>{s.pct}%</Text>
            </View>
            <ProgressBar pct={s.pct} />
            <Text style={[typography.bodyMuted, { marginTop: 4 }]}>{s.registros} registros</Text>
          </View>
        ))}
      </Card>

      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>Frequência individual</Text>
      <Card style={{ padding: 0 }}>
        {individual.map(({ m, s }, idx) => (
          <View
            key={m.id}
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderTopWidth: idx === 0 ? 0 : 1, borderTopColor: colors.divider }}
          >
            <View>
              <Text style={typography.body}>{m.nomeGuerra}</Text>
              <Text style={typography.bodyMuted}>{m.secao} · {s.presencas}/{s.presencas + s.ausencias + s.justificadas + s.atrasos} presenças</Text>
            </View>
            <Text style={{ color: s.frequencia < 60 ? colors.absent : s.frequencia < 80 ? colors.justified : colors.primary, fontWeight: '700' }}>{s.frequencia}%</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
