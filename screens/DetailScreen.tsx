import React from 'react';
import { View, Text, Linking, ScrollView, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons as IonIcon } from '@expo/vector-icons';

export default function DetailsScreen() {
  const route = useRoute<any>();
  const item = route.params.item;
  const hasLoc = item.location?.coordinates?.length === 2;
  const [lng, lat] = hasLoc ? item.location.coordinates : [0,0];

  const navigation = useNavigation();
  return (
    <SafeAreaProvider>
    <SafeAreaView>
      <TouchableOpacity style={{marginHorizontal: 10}} onPress={() => navigation.goBack()}> 
      <IonIcon name='arrow-back' size={24} color={'black'}/>

      </TouchableOpacity>
    <ScrollView style={{ padding: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: '800' }}>{item.name}</Text>
      <Text style={{ color: '#6b7280', marginTop: 4 }}>{(item.categories || []).join(' • ')}</Text>
      {!!item.description && <Text style={{ marginTop: 8 }}>{item.description}</Text>}
      {hasLoc && (
        <MapView style={{ height: 400, marginTop: 12 }} initialRegion={{ latitude: lat, longitude: lng, latitudeDelta: 0.01, longitudeDelta: 0.01 }}>
          <Marker coordinate={{ latitude: lat, longitude: lng }} title={item.name} />
        </MapView>
      )}
      {!!item.phone && (
        <TouchableOpacity onPress={() => Linking.openURL(`tel:${item.phone}`)} style={{ marginTop: 12 }}>
          <Text style={{ color: '#2563eb' }}>Call {item.phone}</Text>
        </TouchableOpacity>
      )}
      {!!item.website && (
        <TouchableOpacity onPress={() => Linking.openURL(item.website)} style={{ marginTop: 8 }}>
          <Text style={{ color: '#2563eb' }}>Open website</Text>
        </TouchableOpacity>
      )}
      {!!item.address && <Text style={{ marginTop: 12 }}>{item.address}</Text>}
    </ScrollView>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}
