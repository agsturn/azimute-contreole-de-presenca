import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';

import HomeScreen from '../screens/HomeScreen';
import MembersScreen from '../screens/MembersScreen';
import MemberFormScreen from '../screens/MemberFormScreen';
import MemberDetailScreen from '../screens/MemberDetailScreen';
import ActivitiesScreen from '../screens/ActivitiesScreen';
import ActivityFormScreen from '../screens/ActivityFormScreen';
import ActivityDetailScreen from '../screens/ActivityDetailScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import StatisticsScreen from '../screens/StatisticsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.bg },
  headerTintColor: colors.textPrimary,
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.bg },
};

function MembersStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="MembrosLista" component={MembersScreen} options={{ title: 'Membros' }} />
      <Stack.Screen name="NovoMembro" component={MemberFormScreen} options={{ title: 'Novo membro' }} />
      <Stack.Screen name="MembroDetalhe" component={MemberDetailScreen} options={{ title: 'Perfil' }} />
    </Stack.Navigator>
  );
}

function ActivitiesStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="AtividadesLista" component={ActivitiesScreen} options={{ title: 'Atividades' }} />
      <Stack.Screen name="NovaAtividade" component={ActivityFormScreen} options={{ title: 'Nova atividade' }} />
      <Stack.Screen name="AtividadeDetalhe" component={ActivityDetailScreen} options={{ title: 'Atividade' }} />
      <Stack.Screen name="Chamada" component={AttendanceScreen} options={{ title: 'Chamada de presença' }} />
    </Stack.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="Inicio" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AtividadeDetalhe" component={ActivityDetailScreen} options={{ title: 'Atividade' }} />
      <Stack.Screen name="Chamada" component={AttendanceScreen} options={{ title: 'Chamada de presença' }} />
      <Stack.Screen name="Ajustes" component={SettingsScreen} options={{ title: 'Ajustes' }} />
    </Stack.Navigator>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.divider },
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            Início: 'home-outline',
            Membros: 'people-outline',
            Atividades: 'calendar-outline',
            Estatísticas: 'stats-chart-outline',
            Ajustes: 'settings-outline',
          };
          return <Ionicons name={map[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início" component={HomeStack} />
      <Tab.Screen name="Membros" component={MembersStack} />
      <Tab.Screen name="Atividades" component={ActivitiesStack} />
      <Tab.Screen name="Estatísticas" component={StatisticsScreen} />
      <Tab.Screen name="Ajustes" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
