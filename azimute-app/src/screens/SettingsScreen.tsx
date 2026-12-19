import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../theme/theme';
import { Card, Avatar, Badge } from '../components/ui';
import { useApp } from '../context/AppContext';

const ROLE_LABEL: Record<string, string> = {
  admin: 'Administrador',
  chefe_secao: 'Chefe de Seção',
  chefe: 'Chefe',
  responsavel: 'Responsável',
};

function Row({ icon, title, subtitle, onPress, danger }: { icon: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string; onPress?: () => void; danger?: boolean }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
      <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.bgElevated, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
        <Ionicons name={icon} size={18} color={danger ? colors.absent : colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[typography.body, danger ? { color: colors.absent } : null]}>{title}</Text>
        {!!subtitle && <Text style={typography.bodyMuted}>{subtitle}</Text>}
      </View>
      {!danger && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const { usuario, logout, podeVerUsuariosAutorizados } = useApp();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={[typography.h1, { marginBottom: spacing.lg }]}>Ajustes</Text>

      <Card style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Avatar seed={usuario?.avatarSeed ?? 'x'} size={56} />
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={typography.h3}>{usuario?.nome}</Text>
          <Text style={typography.bodyMuted}>{usuario?.email}</Text>
          <View style={{ marginTop: 6 }}>
            <Badge label={ROLE_LABEL[usuario?.role ?? 'responsavel']} tone="success" />
          </View>
        </View>
      </Card>

      <Text style={typography.label}>CONTA</Text>
      <Card style={{ marginTop: 6 }}>
        <Row icon="person-outline" title="Editar perfil" subtitle="Foto, nome de guerra e informações" />
        <View style={{ height: 1, backgroundColor: colors.divider }} />
        <Row icon="lock-closed-outline" title="Segurança & senha" subtitle="Alteração de acesso e login" />
      </Card>

      {podeVerUsuariosAutorizados && (
        <>
          <Text style={typography.label}>GERENCIAMENTO</Text>
          <Card style={{ marginTop: 6 }}>
            <Row icon="people-outline" title="Usuários autorizados" subtitle="Gerenciar chefes de seção" />
            <View style={{ height: 1, backgroundColor: colors.divider }} />
            <Row icon="settings-outline" title="Configurar ramos e seções" subtitle="Lobinhos, Escoteiros, Seniores, Pioneiros" />
          </Card>
        </>
      )}

      <Text style={typography.label}>DADOS E BACKUP</Text>
      <Card style={{ marginTop: 6 }}>
        <Row icon="download-outline" title="Exportar frequência (Excel)" subtitle="Gerar planilhas para relatório" />
        <View style={{ height: 1, backgroundColor: colors.divider }} />
        <Row icon="cloud-outline" title="Backup em nuvem" subtitle="Sincronizar histórico" />
      </Card>

      <Card>
        <Text style={typography.h3}>Sobre o Azimute</Text>
        <Text style={[typography.bodyMuted, { marginTop: 6 }]}>
          Aplicativo de controle de presença e gerenciamento de atividades para grupos escoteiros.
        </Text>
        <Text style={[typography.bodyMuted, { marginTop: 8 }]}>🧭 Versão 1.0</Text>
      </Card>

      <Card>
        <Row icon="log-out-outline" title="Sair da conta" onPress={logout} danger />
      </Card>

      <Text style={{ textAlign: 'center', color: colors.textMuted, fontSize: 12, marginTop: spacing.md }}>
        Criado por Ana Gabriela • 2026
      </Text>
    </ScrollView>
  );
}
