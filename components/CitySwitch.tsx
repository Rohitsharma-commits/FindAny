import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
export default function CitySwitch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginVertical: 8 }}>
      {['Chicago','New York','Mumbai'].map(c => (
        <TouchableOpacity key={c} onPress={() => onChange(c)} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: value === c ? '#111827' : '#e5e7eb', marginRight: 8 }}>
          <Text style={{ color: value === c ? 'white' : '#111827', fontWeight: '600' }}>{c}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
