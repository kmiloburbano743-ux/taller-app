import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Detalle() {
  const router = useRouter();
  const { nombre, ciudad, programa, estado } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalle del Perfil</Text>

      <View style={styles.card}>
        <Text style={styles.texto}>Nombre: {nombre}</Text>
        <Text style={styles.texto}>Ciudad: {ciudad}</Text>
        <Text style={styles.texto}>Programa: {programa}</Text>
        <Text style={styles.texto}>Estado: {estado}</Text>
      </View>

      <Pressable style={styles.boton} onPress={() => router.back()}>
        <Text style={styles.botonTexto}>Volver</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    marginBottom: 20,
  },
  texto: {
    fontSize: 16,
    marginBottom: 5,
  },
  boton: {
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 8,
  },
  botonTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
});