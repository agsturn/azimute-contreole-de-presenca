import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Button, FormField, InlineBanner } from '../components/ui';
import { useApp } from '../context/AppContext';
import { Secao } from '../types';

const SECOES: Secao[] = ['Lobinho', 'Escoteiro', 'Sênior', 'Pioneiro'];

export default function MemberFormScreen({ navigation }: any) {
  const { addMembro } = useApp();
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [nomeGuerra, setNomeGuerra] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [secao, setSecao] = useState<Secao>('Escoteiro');
  const [patrulha, setPatrulha] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  const validar = () => {
    if (!nomeCompleto.trim()) return 'Informe o nome completo.';
    if (!nomeGuerra.trim()) return 'Informe o nome de guerra / apelido.';
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dataNascimento)) return 'Data de nascimento inválida (use DD/MM/AAAA).';
    if (!patrulha.trim()) return 'Informe a patrulha/alcateia.';
    return null;
  };

  const onSalvar = async () => {
    const v = validar();
    if (v) { setErro(v); return; }
    setErro(null);
    setSalvando(true);
    await new Promise(r => setTimeout(r, 400));
    addMembro({ nomeCompleto, nomeGuerra, dataNascimento, secao, patrulha, observacoesMedicas: observacoes, ativo: true, avatarSeed: nomeGuerra.toLowerCase() });
    setSalvando(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      {erro && <InlineBanner text={erro} tone="error" />}

      <FormField label="Nome completo" value={nomeCompleto} onChangeText={setNomeCompleto} placeholder="Ex: João Pedro da Silva" />
      <FormField label="Nome de guerra / apelido" value={nomeGuerra} onChangeText={setNomeGuerra} placeholder="Ex: Falcão" />
      <FormField label="Data de nascimento" value={dataNascimento} onChangeText={setDataNascimento} placeholder="DD/MM/AAAA" keyboardType="numeric" />

      <Text style={[typography.label, { marginBottom: 6 }]}>Seção / Ramo</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.lg }}>
        {SECOES.map(s => (
          <TouchableOpacity
            key={s}
            onPress={() => setSecao(s)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: radius.pill,
              backgroundColor: secao === s ? colors.primary : colors.bgElevated,
              borderWidth: 1,
              borderColor: secao === s ? colors.primary : colors.cardBorder,
            }}
          >
            <Text style={{ color: secao === s ? '#fff' : colors.textSecondary, fontWeight: '600' }}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FormField label="Patrulha / Alcateia" value={patrulha} onChangeText={setPatrulha} placeholder="Ex: Gavião" />
      <FormField label="Observações médicas / alergias" value={observacoes} onChangeText={setObservacoes} placeholder="Restrições alimentares, alergias ou cuidados especiais..." multiline />

      <Button title="Salvar membro" onPress={onSalvar} loading={salvando} />
    </ScrollView>
  );
}
