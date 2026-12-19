import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Card, Badge, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

function formatarData(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

export default function ActivitiesScreen({ navigation }: any) {
  const { atividades, presencasDaAtividade, podeCriarAtividades } = useApp();
  const [aba, setAba] = useState<'proximas' | 'anteriores'>('proximas');

  const lista = useMemo(() => {
    return atividades
      .filter(a => (aba === 'proximas' ? a.status === 'agendada' : a.status === 'concluida'))
      .sort((a, b) => (aba === 'proximas' ? (a.data < b.data ? -1 : 1) : a.data < b.data ? 1 : -1));
  }, [atividades, aba]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
        <Text style={typography.h1}>Atividades</Text>
        {podeCriarAtividades && (
          <TouchableOpacity
            onPress={() => navigation.navigate('NovaAtividade')}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 }}
          >
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '700' }}>Nova</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={{ flexDirection: 'row', backgroundColor: colors.bgElevated, borderRadius: radius.md, padding: 4, marginBottom: spacing.md }}>
        {(['proximas', 'anteriores'] as const).map(k => (
          <TouchableOpacity
            key={k}
            onPress={() => setAba(k)}
            style={{ flex: 1, paddingVertical: 8, borderRadius: radius.sm, backgroundColor: aba === k ? colors.primary : 'transparent', alignItems: 'center' }}
          >
            <Text style={{ color: aba === k ? '#fff' : colors.textSecondary, fontWeight: '700' }}>{k === 'proximas' ? 'Próximas' : 'Anteriores'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={lista}
        keyExtractor={a => a.id}
        ListEmptyComponent={<EmptyState icon="calendar-outline" title="Nenhuma atividade" subtitle={aba === 'proximas' ? 'Nenhuma atividade agendada.' : 'Nenhuma atividade concluída ainda.'} />}
        renderItem={({ item }) => {
          const regs = presencasDaAtividade(item.id);
          const presentes = regs.filter(r => r.status === 'presente' || r.status === 'atrasado').length;
          return (
            <TouchableOpacity onPress={() => navigation.navigate('AtividadeDetalhe', { id: item.id })}>
              <Card>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Text style={typography.bodyMuted}>{formatarData(item.data)}</Text>
                  {item.status === 'agendada' ? <Badge label="Agendada" tone="info" /> : <Badge label={`Concluída (${presentes}/${regs.length})`} tone="success" />}
                </View>
                <Text style={[typography.h3, { marginTop: 6 }]}>{item.nome}</Text>
                <Text style={typography.bodyMuted}>{item.horaInicio}{item.horaFim ? ` - ${item.horaFim}` : ''} · {item.local}</Text>
              </Card>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
