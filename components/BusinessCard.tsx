import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
export default function BusinessCard({ item, onPress }: { item: any; onPress: () => void }) {
  const photo = item.photos?.[0] || item.image_url || `https://picsum.photos/seed/${encodeURIComponent(item.name)}/400/240`;
  return (
    <TouchableOpacity onPress={onPress} style={{ backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, overflow: 'hidden' }}>
      <Image source={{ uri: photo }} style={{ width: '100%', height: 160 }} />
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>{item.name}</Text>
        <Text style={{ color: '#6b7280', marginTop: 4 }}>{(item.categories || []).join(' • ')}</Text>
        <Text style={{ marginTop: 6 }}>{item.price_level ? '$'.repeat(item.price_level) : '$$'} • ⭐ {item.rating ?? '--'} ({item.user_ratings_total ?? 0})</Text>
        {!!item.address && <Text style={{ color: '#374151', marginTop: 6 }}>{item.address}</Text>}
      </View>
    </TouchableOpacity>
  );
}
