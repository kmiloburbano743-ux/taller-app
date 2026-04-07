import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native';
import AnimatedButton from '../components/AnimatedButton';

export default function Detalles() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? '#0F172A' : '#F4F6F8' }
    ]}>

      {/* 🐍 SERPIENTE DECORATIVA */}
      <Image
        source={require('../assets/images/serpiente.gif')}
        style={styles.snake}
      />

      <Text style={[
        styles.title,
        { color: isDark ? '#fff' : '#111' }
      ]}>
        Detalles 📄
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: isDark ? '#1E293B' : '#fff' }
      ]}>
        <Text style={{ color: isDark ? '#94A3B8' : '#374151' }}>
          Edad: 22
        </Text>
        <Text style={{ color: isDark ? '#94A3B8' : '#374151' }}>
          Email: andrea@email.com
        </Text>
        <Text style={{ color: isDark ? '#94A3B8' : '#374151' }}>
          Teléfono: 3001234567
        </Text>
      </View>

      <AnimatedButton
        title="Volver al inicio"
        onPress={() => router.push('/')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 18,
    marginBottom: 30,
  },
  snake: {
    position: 'absolute',
    width: 120,
    height: 120,
    top: 10,
    right: 10,
    opacity: 0.8,
  },
});


