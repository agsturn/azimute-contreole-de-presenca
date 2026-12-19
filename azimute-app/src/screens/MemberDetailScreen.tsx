import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, spacing, typography } from '../theme/theme';
import { Avatar, Card, AttendanceTag, Badge, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

export default function MemberDetailScreen({ route }: any) {
  const { id } = route.params;
  const { getMembro, statsDoMembro, historicoDoMembro } = useApp();
  const membro = getMembro(id);
  if (!membro) return <EmptyState title="Membro não encontrado" />;

  const stats = statsDoMembro(id);
  const historico = historicoDoMembro(id);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={{ alignItems: 'center', marginBottom: spacing.lg }}>
        <Avatar seed={membro.avatarSeed} size={84} />
        <Text style={[typography.h1, { marginTop: spacing.md }]}>{membro.nomeCompleto}</Text>
        <Text style={typography.bodyMuted}>"{membro.nomeGuerra}"</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <Badge label={membro.secao} tone="info" />
          <Badge label={membro.patrulha} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.md }}>
        <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
          <Text style={[typography.h2, { color: colors.primary }]}>{stats.presencas}</Text>
          <Text style={typography.bodyMuted}>Presenças</Text>
        </Card>
        <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
          <Text style={[typography.h2, { color: colors.absent }]}>{stats.ausencias}</Text>
          <Text style={typography.bodyMuted}>Ausências</Text>
        </Card>
        <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
          <Text style={[typography.h2, { color: colors.justified }]}>{stats.justificadas}</Text>
          <Text style={typography.bodyMuted}>Justificadas</Text>
        </Card>
        <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
          <Text style={typography.h2}>{stats.frequencia}%</Text>
          <Text style={typography.bodyMuted}>Frequência</Text>
        </Card>
      </View>

      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>Histórico de presença</Text>
      <Card style={{ padding: 0 }}>
        {historico.length === 0 && <View style={{ padding: spacing.lg }}><EmptyState title="Sem registros ainda" /></View>}
        {historico.map((h, idx) => (
          <View
            key={h.atividade.id}
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderTopWidth: idx === 0 ? 0 : 1, borderTopColor: colors.divider }}
          >
            <View style={{ flex: 1 }}>
              <Text style={typography.body} numberOfLines={1}>{h.atividade.nome}</Text>
              <Text style={typography.bodyMuted}>{h.atividade.data.split('-').reverse().join('/')}</Text>
            </View>
            <AttendanceTag status={h.status} />
          </View>
        ))}
      </Card>

      {!!membro.observacoesMedicas && (
        <Card style={{ marginTop: spacing.md }}>
          <Text style={typography.label}>OBSERVAÇÕES MÉDICAS</Text>
          <Text style={[typography.body, { marginTop: 4 }]}>{membro.observacoesMedicas}</Text>
        </Card>
      )}

      <Card style={{ marginTop: spacing.md }}>
        <Text style={typography.label}>NASCIMENTO</Text>
        <Text style={[typography.body, { marginTop: 4 }]}>{membro.dataNascimento}</Text>
      </Card>
    </ScrollView>
  );
}
