import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>gh2apk RN Test</Text>
      <Text style={styles.note}>Minimal Expo app for pipeline verification.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: '#e2e8f0', fontSize: 24, fontWeight: '700', marginBottom: 8 },
  note: { color: '#94a3b8', fontSize: 14, textAlign: 'center' },
});
