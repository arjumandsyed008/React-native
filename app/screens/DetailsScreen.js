import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function DetailsScreen() {
  const { id, title, body, userId } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.metaContainer}>
        <Text style={styles.meta}>Post #{id}</Text>
        <Text style={styles.meta}>•</Text>
        <Text style={styles.meta}>User {userId}</Text>
      </View>
      <View style={styles.separator} />
      <Text style={styles.body}>{body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#222' },
  metaContainer: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  meta: { fontSize: 14, color: '#666' },
  separator: { height: 1, backgroundColor: '#eee', marginVertical: 12 },
  body: { fontSize: 16, lineHeight: 24, color: '#333' },
});
