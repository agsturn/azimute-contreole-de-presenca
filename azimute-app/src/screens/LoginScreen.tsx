import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Button, FormField, InlineBanner } from '../components/ui';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const onSubmit = async () => {
    setErro(null);
    setLoading(true);
    const res = await login(email.trim(), senha);
    setLoading(false);
    if (!res.ok) setErro(res.erro ?? 'Não foi possível entrar.');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: spacing.xl }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: 'center', marginBottom: spacing.xxl }}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: colors.primaryMuted,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: spacing.md,
            }}
          >
            <Ionicons name="compass-outline" size={38} color={colors.primary} />
          </View>
          <Text style={[typography.h1, { letterSpacing: 1 }]}>AZIMUTE</Text>
          <Text style={typography.bodyMuted}>Gestão de presença escoteira</Text>
        </View>

        <View style={{ backgroundColor: colors.card, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 1, borderColor: colors.cardBorder }}>
          <Text style={[typography.h3, { marginBottom: spacing.lg }]}>Entrar no sistema</Text>

          {erro && <InlineBanner text={erro} tone="error" />}

          <FormField label="E-mail institucional" value={email} onChangeText={setEmail} placeholder="seu.email@escoteiros.org.br" keyboardType="email-address" />
          <FormField
            label="Senha"
            value={senha}
            onChangeText={setSenha}
            placeholder="••••••••"
            secureTextEntry={!verSenha}
            rightIcon={verSenha ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setVerSenha(v => !v)}
          />

          <Button title="Acessar painel" onPress={onSubmit} loading={loading} />

          <Text style={{ color: colors.primary, textAlign: 'center', marginTop: spacing.lg, fontSize: 13 }} onPress={() => setErro('Recuperação de acesso: entre em contato com a administração do grupo.')}>
            Esqueci minha senha
          </Text>
        </View>

        <Text style={{ color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl, fontSize: 12 }}>
          Criado por Ana Gabriela • 2026
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
