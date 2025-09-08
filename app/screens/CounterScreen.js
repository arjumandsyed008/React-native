import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.count}>{count}</Text>
      <View style={styles.row}>
        <Button title="–" onPress={() => setCount(c => c - 1)} />
        <View style={{ width: 12 }} />
        <Button title="+" onPress={() => setCount(c => c + 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  count: { fontSize: 64, fontWeight: '800', marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
