import { View, Text, StyleSheet } from 'react-native';

export function GlassCard({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(140, 188, 255, 0.35)',
    backgroundColor: 'rgba(11, 20, 45, 0.58)',
    shadowColor: '#73d8ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5
  },
  title: {
    color: '#b9e7ff',
    fontWeight: '700',
    marginBottom: 10,
    fontSize: 16
  }
});
