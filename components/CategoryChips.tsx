import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';
const CATS = ['Food','Sweets','Restaurant','Groceries','Clothing','Jewelry','Tailor','Boutique','Wedding-Decor','Wedding-Photographer','Wedding-Mehendi','Wedding-DJ','Wedding-Venue','Puja-Items','Temple','Event-Organizer'];
export default function CategoryChips({ value, onChange }: { value?: string; onChange: (v?: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
      <TouchableOpacity onPress={() => onChange(undefined)} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: !value ? '#111827' : '#e5e7eb', marginRight: 8 }}>
        <Text style={{ color: !value ? 'white' : '#111827', fontWeight: '600', }}>All</Text>
      </TouchableOpacity>
      {CATS.map(c => (
        <TouchableOpacity key={c} onPress={() => onChange(c)} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: value === c ? '#111827' : '#e5e7eb', marginRight: 8 }}>
          <Text style={{ color: value === c ? 'white' : '#111827', fontWeight: '600' }}>{c}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
