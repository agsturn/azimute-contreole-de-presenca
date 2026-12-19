import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Button, FormField, InlineBanner } from '../components/ui';
import { useApp } from '../context/AppContext';
import { ActivityType } from '../types';

const TIPOS: ActivityType[] = ['Reunião semanal', 'Atividade externa', 'Acampamento', 'Curso/Treinamento', 'Evento distrital'];

export default function ActivityFormScreen({ navigation }: any) {
  const { addAtividade } = useApp();
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFim, setHoraFim] = useState('');
  const [local, setLocal] = useState('');
  const [tipo, setTipo] = useState<ActivityType>('Reunião semanal');
  const [descricao, setDescricao] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  const validar = () => {
    if (!nome.trim()) return 'Informe o nome da atividade.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return 'Data inválida (use AAAA-MM-DD).';
    if (!/^\d{2}:\d{2}$/.test(horaInicio)) return 'Horário inválido (use HH:MM).';
    if (!local.trim()) return 'Informe o local.';
    return null;
  };

  const onSalvar = async () => {
    const v = validar();
    if (v) { setErro(v); return; }
    setErro(null);
    setSalvando(true);
    await new Promise(r => setTimeout(r, 400));
    const nova = addAtividade({ nome, data, horaInicio, horaFim: horaFim || undefined, local, tipo, descricao });
    setSalvando(false);
    navigation.replace('AtividadeDetalhe', { id: nova.id });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      {erro && <InlineBanner text={erro} tone="error" />}

      <FormField label="Nome" value={nome} onChangeText={setNome} placeholder="Ex: Instrução de Pioneirismo" />
      <FormField label="Data" value={data} onChangeText={setData} placeholder="AAAA-MM-DD" keyboardType="numeric" />
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <FormField label="Horário início" value={horaInicio} onChangeText={setHoraInicio} placeholder="14:00" keyboardType="numeric" />
        </View>
        <View style={{ flex: 1 }}>
          <FormField label="Horário fim" value={horaFim} onChangeText={setHoraFim} placeholder="17:00 (opcional)" keyboardType="numeric" />
        </View>
      </View>
      <FormField label="Local" value={local} onChangeText={setLocal} placeholder="Ex: Sede do grupo" />

      <Text style={[typography.label, { marginBottom: 6 }]}>Tipo</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.lg }}>
        {TIPOS.map(t => (
          <TouchableOpacity
            key={t}
            onPress={() => setTipo(t)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: radius.pill,
              backgroundColor: tipo === t ? colors.primary : colors.bgElevated,
              borderWidth: 1,
              borderColor: tipo === t ? colors.primary : colors.cardBorder,
            }}
          >
            <Text style={{ color: tipo === t ? '#fff' : colors.textSecondary, fontWeight: '600', fontSize: 13 }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FormField label="Descrição / Programação" value={descricao} onChangeText={setDescricao} placeholder="Detalhes das tarefas, materiais necessários, instruções..." multiline />

      <Button title="Criar atividade" onPress={onSalvar} loading={salvando} />
    </ScrollView>
  );
}
