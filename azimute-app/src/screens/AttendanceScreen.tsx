import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, radius, statusColor } from '../theme/theme';
import { SearchBar, Button, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';
import { AttendanceStatus } from '../types';

const OPCOES: { key: AttendanceStatus; label: string }[] = [
  { key: 'presente', label: 'P' },
  { key: 'ausente', label: 'F' },
  { key: 'justificada', label: 'J' },
  { key: 'atrasado', label: 'A' },
];

export default function AttendanceScreen({ route, navigation }: any) {
  const { id } = route.params;
  const { getAtividade, membros, presencasDaAtividade, setPresenca, finalizarChamada } = useApp();
  const atividade = getAtividade(id);
  const [busca, setBusca] = useState('');

  const registros = presencasDaAtividade(id);
  const statusPorMembro = useMemo(() => {
    const map: Record<string, AttendanceStatus> = {};
    registros.forEach(r => (map[r.membroId] = r.status));
    return map;
  }, [registros]);

  const convocados = useMemo(
    () => membros.filter(m => atividade?.convocados.includes(m.id) ?? true).filter(m => !busca || m.nomeCompleto.toLowerCase().includes(busca.toLowerCase())),
    [membros, atividade, busca]
  );

  const totalRegistrado = convocados.filter(m => statusPorMembro[m.id]).length;

  const marcarTodosPresentes = () => {
    convocados.forEach(m => setPresenca(id, m.id, 'presente'));
  };

  const onFinalizar = () => {
    finalizarChamada(id);
    navigation.goBack();
  };

  if (!atividade) return <EmptyState title="Atividade não encontrada" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}>
        <Text style={typography.h2}>Chamada</Text>
        <Text style={typography.bodyMuted}>{totalRegistrado}/{convocados.length} registrados</Text>
      </View>

      <TouchableOpacity
        onPress={marcarTodosPresentes}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: colors.bgElevated, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.cardBorder }}
      >
        <Text style={{ color: colors.textPrimary, fontWeight: '600', fontSize: 13 }}>✓ Marcar todos presentes</Text>
      </TouchableOpacity>

      <SearchBar value={busca} onChangeText={setBusca} placeholder="Buscar membro..." />

      <FlatList
        style={{ marginTop: spacing.md }}
        data={convocados}
        keyExtractor={m => m.id}
        renderItem={({ item }) => {
          const atual = statusPorMembro[item.id];
          return (
            <View style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.divider }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={typography.body}>{item.nomeCompleto}</Text>
                  <Text style={typography.bodyMuted}>{item.nomeGuerra} · {item.secao} · {item.patrulha}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  {OPCOES.map(op => {
                    const ativo = atual === op.key;
                    return (
                      <TouchableOpacity
                        key={op.key}
                        onPress={() => setPresenca(id, item.id, op.key)}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 15,
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: ativo ? statusColor(op.key!) : colors.bgElevated,
                          borderWidth: 1,
                          borderColor: ativo ? statusColor(op.key!) : colors.cardBorder,
                        }}
                      >
                        <Text style={{ color: ativo ? '#fff' : colors.textSecondary, fontWeight: '700', fontSize: 12 }}>{op.label}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          );
        }}
      />

      <View style={{ paddingTop: spacing.md }}>
        <Button title={`Finalizar e salvar (${totalRegistrado}/${convocados.length})`} onPress={onFinalizar} disabled={totalRegistrado === 0} />
      </View>
    </View>
  );
}
