import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { useRouter, useNavigation } from 'expo-router';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function PostsScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const navigation = useNavigation();

  const fetchPosts = async () => {
    try {
      const res = await fetch(POSTS_URL);
      const data = await res.json();
      setPosts(data);
    } catch (e) {
      console.warn('Failed to fetch posts', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  // ✅ Add Counter button in header
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => router.push('/screens/CounterScreen')}>
          <Text style={{ fontSize: 16, color: '#007AFF', fontWeight: '600' }}>Counter</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchPosts();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: '/screens/DetailsScreen',
          params: { id: item.id, title: item.title, body: item.body, userId: item.userId },
        })
      }
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={2} style={styles.body}>{item.body}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10, color: '#555' }}>Loading posts...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>📋 Posts</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 16 }}
        ListFooterComponent={<Text style={styles.footer}>🚀 End of List</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  center: { justifyContent: 'center', alignItems: 'center', flex: 1 },
  header: { 
    padding: 16, 
    borderBottomWidth: 1, 
    borderColor: '#eee', 
    alignItems: 'center', 
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerText: { fontSize: 22, fontWeight: '700', color: '#007AFF' },
  card: { 
    marginBottom: 14, 
    padding: 16, 
    backgroundColor: '#fff',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 6, color: '#222' },
  body: { fontSize: 14, color: '#555' },
  footer: { textAlign: 'center', paddingVertical: 20, color: '#888', fontWeight: '500' },
});
