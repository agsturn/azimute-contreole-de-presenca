import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors, spacing, typography } from '../theme/theme';
import { Card, Badge, Button, AttendanceTag, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

function formatarDataLonga(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

export default function ActivityDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const { getAtividade, presencasDaAtividade, getMembro, podeFazerChamada } = useApp();
  const atividade = getAtividade(id);
  if (!atividade) return <EmptyState title="Atividade não encontrada" />;

  const registros = presencasDaAtividade(id);
  const presentes = registros.filter(r => r.status === 'presente').length;
  const atrasados = registros.filter(r => r.status === 'atrasado').length;
  const ausentes = registros.filter(r => r.status === 'ausente').length;
  const justificadas = registros.filter(r => r.status === 'justificada').length;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: spacing.sm }}>
        {atividade.status === 'agendada' ? <Badge label="Agendada" tone="info" /> : <Badge label="Concluída" tone="success" />}
        <Badge label={atividade.tipo} />
      </View>
      <Text style={typography.h1}>{atividade.nome}</Text>
      <Text style={[typography.bodyMuted, { marginTop: 4 }]}>{formatarDataLonga(atividade.data)} · {atividade.horaInicio}{atividade.horaFim ? `–${atividade.horaFim}` : ''}</Text>
      <Text style={typography.bodyMuted}>📍 {atividade.local}</Text>

      {!!atividade.descricao && (
        <Card style={{ marginTop: spacing.md }}>
          <Text style={typography.body}>{atividade.descricao}</Text>
        </Card>
      )}

      {atividade.status === 'agendada' ? (
        podeFazerChamada && (
          <View style={{ marginTop: spacing.lg }}>
            <Button title="Fazer chamada" icon="people-outline" onPress={() => navigation.navigate('Chamada', { id: atividade.id })} />
          </View>
        )
      ) : (
        <>
          <Text style={[typography.h3, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Presenças registradas</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.md }}>
            <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
              <Text style={[typography.h2, { color: colors.present }]}>{presentes}</Text>
              <Text style={typography.bodyMuted}>Presentes</Text>
            </Card>
            <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
              <Text style={[typography.h2, { color: colors.late }]}>{atrasados}</Text>
              <Text style={typography.bodyMuted}>Atrasados</Text>
            </Card>
            <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
              <Text style={[typography.h2, { color: colors.absent }]}>{ausentes}</Text>
              <Text style={typography.bodyMuted}>Ausentes</Text>
            </Card>
            <Card style={{ flex: 1, minWidth: '45%', marginBottom: 0, alignItems: 'center' }}>
              <Text style={[typography.h2, { color: colors.justified }]}>{justificadas}</Text>
              <Text style={typography.bodyMuted}>Justificadas</Text>
            </Card>
          </View>

          <Card style={{ padding: 0 }}>
            {registros.map((r, idx) => {
              const m = getMembro(r.membroId);
              if (!m) return null;
              return (
                <View
                  key={r.membroId}
                  style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderTopWidth: idx === 0 ? 0 : 1, borderTopColor: colors.divider }}
                >
                  <Text style={typography.body}>{m.nomeCompleto}</Text>
                  <AttendanceTag status={r.status} />
                </View>
              );
            })}
          </Card>

          {podeFazerChamada && (
            <View style={{ marginTop: spacing.lg }}>
              <Button title="Editar chamada" variant="secondary" icon="create-outline" onPress={() => navigation.navigate('Chamada', { id: atividade.id })} />
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}
