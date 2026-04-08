import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AppButton({ label, onPress, variant = 'primary', style }) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'secondary' ? styles.secondary : styles.primary,
        variant === 'outline' ? styles.outline : null,
        variant === 'danger' ? styles.danger : null,
        style,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.label,
          variant === 'outline' ? styles.outlineLabel : null,
          variant === 'secondary' ? styles.secondaryLabel : null,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primary: {
    backgroundColor: '#0066CC',
  },
  secondary: {
    backgroundColor: '#DCE9F8',
  },
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D6E1F4',
  },
  danger: {
    backgroundColor: '#B42318',
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  secondaryLabel: {
    color: '#0B1F3A',
  },
  outlineLabel: {
    color: '#0B1F3A',
  },
});
