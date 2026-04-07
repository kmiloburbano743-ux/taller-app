import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native';
import AnimatedButton from '../components/AnimatedButton';

export default function Perfil() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? '#0F172A' : '#F4F6F8' }
    ]}>

      {/* 📸 FOTO */}
      <Image
        source={require('../assets/images/perfil.jpg')}
        style={styles.avatar}
      />

      <Text style={[
        styles.title,
        { color: isDark ? '#fff' : '#111' }
      ]}>
        Andrea Benavides
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: isDark ? '#1E293B' : '#fff' }
      ]}>
        <Text style={{ color: isDark ? '#94A3B8' : '#6B7280' }}>
          Estado:
        </Text>

        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: isDark ? '#fff' : '#111'
        }}>
          Disponible
        </Text>
      </View>

      <AnimatedButton
        title="Ver Detalles"
        onPress={() => router.push('/detalles')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    padding: 20,
    borderRadius: 18,
    marginBottom: 30,
  },
});




