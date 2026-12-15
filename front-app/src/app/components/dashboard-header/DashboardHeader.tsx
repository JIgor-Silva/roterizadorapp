import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { LogOut, Store } from 'lucide-react-native';
import type { DashboardHeaderProps } from './DashboardHeader.types';
import { styles } from './DashboardHeader.styles';
import { dashboardColors } from '../../styles/dashboardTheme';
import { getInitials, getDisplayName, formatToday } from '../../utils/formatters';

export const DashboardHeader = ({ userName, role, storeName, onLogout }: DashboardHeaderProps) => {
  const roleLabel = role === 'admin' ? 'Administrador' : 'Entregador';

  return (
    <View style={styles.container}>
      <View style={styles.identity}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(userName)}</Text>
        </View>
        <View style={styles.texts}>
          <Text style={styles.date}>{formatToday()}</Text>
          <Text style={styles.greeting} numberOfLines={1}>Olá, {getDisplayName(userName)}</Text>
          <View style={styles.metaRow}>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{roleLabel}</Text>
            </View>
            {storeName ? (
              <View style={styles.storeRow}>
                <Store size={14} color={dashboardColors.textMuted} />
                <Text style={styles.store} numberOfLines={1}>{storeName}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
      <Pressable
        onPress={onLogout}
        accessibilityRole="button"
        accessibilityLabel="Sair"
        style={({ pressed }) => [styles.logoutButton, pressed && { opacity: 0.8 }]}
      >
        <LogOut size={16} color={dashboardColors.textSecondary} />
        <Text style={styles.logoutText}>Sair</Text>
      </Pressable>
    </View>
  );
};

export default DashboardHeader;
