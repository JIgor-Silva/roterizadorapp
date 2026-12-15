import { ComponentType } from 'react';
import LoginScreen from '../screens/LoginScreen';
import MapScreen from '../screens/MapScreen';

import DashboardScreen from '../screens/DashboardScreen';

export type ScreenConfig = {
  name: string;
  component: ComponentType<any>;
  options?: any; // Opções de tela do React Navigation
};

// Telas acessíveis a todos (não autenticados)
const publicScreens: ScreenConfig[] = [
  { name: 'Login', component: LoginScreen, options: { headerShown: false, gestureEnabled: false } },
];

// Telas para usuários autenticados (admin e entregador)
const authenticatedScreens: ScreenConfig[] = [
  {
    name: 'Dashboard',
    component: DashboardScreen,
    options: {
      headerShown: false,
    },
  },
  { name: 'Map', component: MapScreen, options: { title: 'Mapa', headerShown: false } },
  // Adicione outras telas compartilhadas aqui
];

// Mapeamento de roles para suas respectivas telas
export const screenConfigByRole: Record<string, ScreenConfig[]> = {
  public: publicScreens,
  delivery_person: authenticatedScreens, // Chave alinhada com a API
  admin: authenticatedScreens,
};
