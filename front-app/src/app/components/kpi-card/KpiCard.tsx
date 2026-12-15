import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { KpiCardProps } from './KpiCard.types';
import { styles } from './KpiCard.styles';

export const KpiCard = ({
  icon: Icon,
  label,
  value,
  total,
  color,
  softColor,
  active = false,
  onPress,
}: KpiCardProps) => {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      style={({ pressed }) => [
        styles.card,
        active && styles.cardActive,
        pressed && { opacity: 0.85 },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.iconBox, { backgroundColor: softColor }]}>
          <Icon size={18} color={color} />
        </View>
        <Text style={styles.percent}>{percent}%</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
      </View>
    </Pressable>
  );
};

export default KpiCard;
