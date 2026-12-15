import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { StatusFilterOption, StatusFilterProps } from './StatusFilter.types';
import { styles } from './StatusFilter.styles';

export const StatusFilter = ({ options, selected, onSelect }: StatusFilterProps) => {
  const isActive = (option: StatusFilterOption) => option.value === selected;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onSelect(option.value)}
          accessibilityRole="button"
          accessibilityState={{ selected: isActive(option) }}
          style={[styles.chip, isActive(option) && styles.chipActive]}
        >
          <View style={[styles.dot, { backgroundColor: option.color }]} />
          <Text style={[styles.label, isActive(option) && styles.labelActive]}>
            {option.label}
          </Text>
          <Text style={styles.count}>{option.count}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default StatusFilter;
