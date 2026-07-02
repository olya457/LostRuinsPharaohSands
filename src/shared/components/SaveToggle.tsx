import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {palette} from '../design/palette';

export function SaveToggle({
  active,
  onPress,
  label = 'Save',
}: {
  active: boolean;
  onPress: () => void;
  label?: string;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={active ? `Remove ${label}` : label}
      onPress={onPress}
      style={[styles.button, active && styles.active]}>
      <Text style={[styles.text, active && styles.activeText]}>
        {active ? 'Saved' : label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 34,
    borderRadius: 8,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: palette.line,
  },
  active: {
    backgroundColor: palette.gold,
    borderColor: 'rgba(255,255,255,0.34)',
  },
  text: {
    color: palette.white,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },
  activeText: {
    color: palette.ink,
  },
});
