import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { colors } from '../theme/theme';
import { useApp } from '../context/AppContext';
import LoginScreen from '../screens/LoginScreen';
import MainTabs from './MainTabs';

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.textPrimary,
    border: colors.divider,
    primary: colors.primary,
  },
};

export default function RootNavigator() {
  const { isLoggedIn } = useApp();
  return (
    <NavigationContainer theme={navTheme}>
      {isLoggedIn ? <MainTabs /> : <LoginScreen />}
    </NavigationContainer>
  );
}
