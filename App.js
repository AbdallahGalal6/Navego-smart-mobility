import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  StatusBar,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function App() {
  const [tab, setTab] = useState('home');
  const [query, setQuery] = useState('');

  const sampleCards = [
    { id: '1', title: 'Route suggestion', subtitle: 'Walk 5 min · Tram 12 min' },
    { id: '2', title: 'Fastest route', subtitle: 'Bus 8 min · Walk 3 min' },
    { id: '3', title: 'Scenic route', subtitle: 'Walk 15 min' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>Navego demo</Text>
          <Text style={styles.appTag}>Style-only prototype</Text>
        </View>
        <TouchableOpacity style={styles.avatar} activeOpacity={0.7}>
          <Text style={styles.avatarText}>MA</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <MaterialIcons name="search" size={22} color="#666" style={{ marginLeft: 8 }} />
        <TextInput
          placeholder="From — To"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.filterBtn} activeOpacity={0.8}>
          <MaterialIcons name="tune" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cards list */}
        <View style={styles.cardList}>
          {sampleCards.map((c) => (
            <View key={c.id} style={styles.card}>
              <View style={styles.cardLeft}>
                <View style={styles.modeCircle} />
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.cardTitle}>{c.title}</Text>
                <Text style={styles.cardSubtitle}>{c.subtitle}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#bbb" />
            </View>
          ))}
        </View>

        {/* Map placeholder */}
        <View style={styles.sectionTitleWrap}>
          <Text style={styles.sectionTitle}>Map preview</Text>
        </View>
        <View style={styles.mapPlaceholder}>
          <Image
            source={{ uri: 'https://via.placeholder.com/800x400?text=Map+Preview' }}
            style={styles.mapImage}
            resizeMode="cover"
          />
        </View>

        {/* Wallet sample */}
        <View style={styles.sectionTitleWrap}>
          <Text style={styles.sectionTitle}>Wallet</Text>
        </View>
        <View style={styles.walletCard}>
          <View>
            <Text style={styles.ticketType}>Single Ride</Text>
            <Text style={styles.ticketPrice}>$2.50</Text>
          </View>
          <TouchableOpacity style={styles.useBtn} activeOpacity={0.8}>
            <Text style={styles.useBtnText}>Show</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Bottom Tabs */}
      <View style={styles.tabBar}>
        <TabItem label="Home" icon="home" active={tab === 'home'} onPress={() => setTab('home')} />
        <TabItem label="Map" icon="map" active={tab === 'map'} onPress={() => setTab('map')} />
        <TabItem label="Tickets" icon="confirmation-number" active={tab === 'tickets'} onPress={() => setTab('tickets')} />
        <TabItem label="Settings" icon="settings" active={tab === 'settings'} onPress={() => setTab('settings')} />
      </View>
    </SafeAreaView>
  );
}

function TabItem({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tabItem} onPress={onPress} activeOpacity={0.7}>
      <MaterialIcons name={icon} size={24} color={active ? '#2f80ed' : '#999'} />
      <Text style={[styles.tabLabel, active && { color: '#2f80ed' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7f8fb' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  appName: { fontSize: 20, fontWeight: '700', color: '#111' },
  appTag: { fontSize: 12, color: '#666' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2f80ed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700' },
  searchWrap: {
    margin: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 8,
    elevation: 1,
  },
  searchInput: { flex: 1, paddingHorizontal: 8, fontSize: 16, color: '#111' },
  filterBtn: {
    backgroundColor: '#2f80ed',
    padding: 8,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginRight: 4,
  },
  content: { flex: 1, paddingHorizontal: 12 },
  cardList: { marginTop: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
  },
  cardLeft: { marginRight: 12 },
  modeCircle: { width: 42, height: 42, borderRadius: 8, backgroundColor: '#eef6ff' },
  cardRight: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
  cardSubtitle: { fontSize: 13, color: '#666', marginTop: 4 },
  sectionTitleWrap: { marginTop: 6, marginBottom: 6 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#333' },
  mapPlaceholder: {
    height: 180,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#ddd',
  },
  mapImage: { width: '100%', height: '100%' },
  walletCard: {
    marginTop: 12,
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  ticketType: { fontSize: 15, fontWeight: '700' },
  ticketPrice: { fontSize: 13, color: '#666', marginTop: 6 },
  useBtn: {
    backgroundColor: '#2f80ed',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  useBtnText: { color: '#fff', fontWeight: '700' },
  tabBar: {
    height: 64,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: { alignItems: 'center' },
  tabLabel: { fontSize: 11, color: '#777', marginTop: 2 },
});
