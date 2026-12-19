import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/theme';
import { Avatar, SearchBar, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';
import { Secao } from '../types';

const SECOES: (Secao | 'Todos')[] = ['Todos', 'Lobinho', 'Escoteiro', 'Sênior', 'Pioneiro'];

export default function MembersScreen({ navigation }: any) {
  const { membros, statsDoMembro, podeGerenciarMembros } = useApp();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<Secao | 'Todos'>('Todos');

  const lista = useMemo(() => {
    return membros
      .filter(m => m.ativo)
      .filter(m => filtro === 'Todos' || m.secao === filtro)
      .filter(m => {
        const q = busca.toLowerCase();
        return !q || m.nomeCompleto.toLowerCase().includes(q) || m.nomeGuerra.toLowerCase().includes(q) || m.patrulha.toLowerCase().includes(q);
      })
      .sort((a, b) => a.nomeCompleto.localeCompare(b.nomeCompleto));
  }, [membros, busca, filtro]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
        <Text style={typography.h1}>Membros</Text>
        {podeGerenciarMembros && (
          <TouchableOpacity
            onPress={() => navigation.navigate('NovoMembro')}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 }}
          >
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '700' }}>Novo</Text>
          </TouchableOpacity>
        )}
      </View>

      <SearchBar value={busca} onChangeText={setBusca} placeholder="Buscar por nome, apelido ou patrulha..." />

      <FlatList
        horizontal
        data={SECOES}
        keyExtractor={s => s}
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: spacing.md, flexGrow: 0 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setFiltro(item)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
              backgroundColor: filtro === item ? colors.primary : colors.bgElevated,
              marginRight: 8,
              borderWidth: 1,
              borderColor: filtro === item ? colors.primary : colors.cardBorder,
            }}
          >
            <Text style={{ color: filtro === item ? '#fff' : colors.textSecondary, fontWeight: '600' }}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={lista}
        keyExtractor={m => m.id}
        ListEmptyComponent={<EmptyState icon="people-outline" title="Nenhum membro encontrado" subtitle="Ajuste a busca ou os filtros." />}
        renderItem={({ item }) => {
          const s = statsDoMembro(item.id);
          return (
            <TouchableOpacity
              onPress={() => navigation.navigate('MembroDetalhe', { id: item.id })}
              style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.divider }}
            >
              <Avatar seed={item.avatarSeed} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={typography.body}>{item.nomeCompleto}</Text>
                <Text style={typography.bodyMuted}>{item.nomeGuerra} · {item.secao} · {item.patrulha}</Text>
              </View>
              <Text style={{ color: s.frequencia < 60 ? colors.absent : colors.primary, fontWeight: '700' }}>{s.frequencia}%</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
