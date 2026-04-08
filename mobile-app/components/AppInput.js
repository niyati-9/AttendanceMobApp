import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function AppInput({ label, ...props }) {
  return (
    <View style={styles.field}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput style={styles.input} placeholderTextColor="#8C9AB7" {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    color: '#5F6F88',
  },
  input: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    color: '#15213A',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#D6E1F4',
  },
});
