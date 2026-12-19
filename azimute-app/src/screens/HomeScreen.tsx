import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Card, Avatar, Badge } from '../components/ui';
import { useApp } from '../context/AppContext';

function formatarDataLonga(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

export default function HomeScreen({ navigation }: any) {
  const { usuario, membros, atividades, statsGerais, statsDoMembro } = useApp();

  const proxima = atividades.filter(a => a.status === 'agendada').sort((a, b) => (a.data < b.data ? -1 : 1))[0];
  const recentes = atividades.filter(a => a.status === 'concluida').slice(0, 3);
  const { frequenciaGeral } = statsGerais();

  const emAtencao = membros
    .map(m => ({ m, s: statsDoMembro(m.id) }))
    .filter(x => x.s.frequencia < 60)
    .sort((a, b) => a.s.frequencia - b.s.frequencia)
    .slice(0, 5);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl }}>
        <View>
          <Text style={typography.bodyMuted}>Sempre alerta!</Text>
          <Text style={typography.h1}>Olá, {usuario?.nomeGuerra}!</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Ajustes')}>
          <Avatar seed={usuario?.avatarSeed ?? 'x'} size={48} />
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md }}>
        <Card style={{ flex: 1, marginBottom: 0 }}>
          <Text style={typography.bodyMuted}>Membros ativos</Text>
          <Text style={[typography.h1, { marginTop: 4 }]}>{membros.filter(m => m.ativo).length}</Text>
        </Card>
        <Card style={{ flex: 1, marginBottom: 0 }}>
          <Text style={typography.bodyMuted}>Frequência média</Text>
          <Text style={[typography.h1, { marginTop: 4, color: colors.primary }]}>{frequenciaGeral}%</Text>
        </Card>
      </View>

      {proxima && (
        <TouchableOpacity onPress={() => navigation.navigate('AtividadeDetalhe', { id: proxima.id })}>
          <Card style={{ backgroundColor: colors.primaryMuted, borderColor: colors.primaryDark }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 12 }}>PRÓXIMA ATIVIDADE</Text>
              <Badge label="Agendada" tone="info" />
            </View>
            <Text style={[typography.h2, { marginTop: 6 }]}>{proxima.nome}</Text>
            <Text style={[typography.bodyMuted, { marginTop: 2 }]}>{formatarDataLonga(proxima.data)} • {proxima.horaInicio} • {proxima.local}</Text>
          </Card>
        </TouchableOpacity>
      )}

      <Text style={[typography.h3, { marginTop: spacing.md, marginBottom: spacing.sm }]}>Atividades recentes</Text>
      {recentes.map(a => (
        <TouchableOpacity key={a.id} onPress={() => navigation.navigate('AtividadeDetalhe', { id: a.id })}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <Text style={typography.body} numberOfLines={1}>{a.nome}</Text>
                <Text style={typography.bodyMuted}>{formatarDataLonga(a.data).split(',')[0]}, {a.data.split('-').reverse().slice(0, 2).join('/')}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Card>
        </TouchableOpacity>
      ))}

      {emAtencao.length > 0 && (
        <>
          <Text style={[typography.h3, { marginTop: spacing.md, marginBottom: spacing.sm, color: colors.absent }]}>⚠ Frequência de atenção (&lt;60%)</Text>
          <Card style={{ borderColor: '#4A2323' }}>
            {emAtencao.map(({ m, s }, idx) => (
              <View key={m.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: idx === 0 ? 0 : 1, borderTopColor: colors.divider }}>
                <View>
                  <Text style={typography.body}>{m.nomeGuerra} ({m.nomeCompleto.split(' ')[0]})</Text>
                  <Text style={typography.bodyMuted}>{m.secao} · {m.patrulha}</Text>
                </View>
                <Text style={{ color: colors.absent, fontWeight: '700' }}>{s.frequencia}%</Text>
              </View>
            ))}
          </Card>
        </>
      )}
    </ScrollView>
  );
}
