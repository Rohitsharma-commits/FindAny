import React, { useEffect, useState } from 'react';
import { View, TextInput,Image,StyleSheet, FlatList, Text,TouchableOpacity, Button, ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';
import BusinessCard from '../components/BusinessCard';
import CitySwitch from '../components/CitySwitch';
import CategoryChips from '../components/CategoryChips';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from 'axios';

export default function HomeScreen() {
  const nav = useNavigation<any>();
  const [location, setLocation] = useState('mumbai');
  const [category, setCategory] = useState<string>('All');
  const [q, setQ] = useState('');
  const [data, setData] = useState<any[]>([]);
  const [loc, setLoc] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { (async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLoc(position.coords);
    }
  })(); }, []);

  async function load() {
    setLoading(true);
    try {
      const params: any = { q: q || undefined,location, category, limit: 30 };
      if (loc) { params.lat = loc.latitude; params.lng = loc.longitude; }
      const res = await axios.get('http://localhost:4000/api/search', { params });
      setData(res.data.data || []);
    } catch (e) {
      console.error(e);
    } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, [location, category]);

  return (
    <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <View style={{ padding: 12 }}>
        {/* <CitySwitch value={city} onChange={(c: string) => setCity(c)} /> */}
        <TextInput placeholder="Search City/State" value={location} onChangeText={setLocation} onSubmitEditing={load} style={{ backgroundColor: 'white', borderRadius: 10,marginBottom:10, padding: 10 }} />

        <TextInput placeholder="Search (saree, mehendi...)" value={q} onChangeText={setQ} onSubmitEditing={load} style={{ backgroundColor: 'white', borderRadius: 10, padding: 10 }} />
        <View style={{marginBottom: 10}}>
          <CategoryChips value={category} onChange={setCategory} />
        </View>
        {/* <Button title="Refresh" onPress={load} /> */}
        {loading ? <ActivityIndicator style={{ marginTop: 20 }} /> : (
          <FlatList showsVerticalScrollIndicator={false} data={data} keyExtractor={(i) => i.id} renderItem={({ item }) => (
            <BusinessCard item={item} onPress={() => nav.navigate('Detail', { item })} />
          )} style={{ marginTop: 12 }} ListEmptyComponent={<Text style={{ padding: 24 }}>No results</Text>} 
          refreshing={loading}
          onRefresh={load}
          />
        )}
      </View>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}
