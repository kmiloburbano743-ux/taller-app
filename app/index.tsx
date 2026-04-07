import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native';
import AnimatedButton from '../components/AnimatedButton';

export default function Home() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? '#0F172A' : '#F4F6F8' }
    ]}>

      <Text style={[
        styles.title,
        { color: isDark ? '#fff' : '#111' }
      ]}>
        Bienvenido 👋
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: isDark ? '#1E293B' : '#fff' }
      ]}>
        <Text style={[styles.name, { color: isDark ? '#fff' : '#111' }]}>
          Andrea Benavides
        </Text>
        <Text style={{ color: isDark ? '#94A3B8' : '#6B7280' }}>
          Pasto
        </Text>
      </View>

      <AnimatedButton
        title="Ir al Perfil"
        onPress={() => router.push('/perfil')}
      />

      {/* 🎥 GIF ABAJO */}
      <Image
        source={require('../assets/images/animacion.gif')}
        style={styles.gif}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  card: {
    padding: 20,
    borderRadius: 18,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
  },
  gif: {
    width: '100%',
    height: 150,
    borderRadius: 12,
  },
});

/*
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio 🚀</Text>
      <Text style={styles.counter}>Contador: {contador}</Text>

      <Button title="Sumar" onPress={() => setContador(contador + 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", color: "#4A90E2" },
  counter: { fontSize: 20, marginVertical: 10 }
});

*/
/*import { useRouter } from "expo-router";
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

function TarjetaPerfil(props){
  return(
    <View style={styles.card}> 
      <Text>{props.nombre}</Text>
      <Text>{props.ciudad}</Text>
      <Text>{props.programa}</Text>
    </View>
  );
}
export default function Home(){
  const router = useRouter();
  const [estado, setEstado]=useState("Disponible");
  const cambiarEstado =()=>{
    setEstado((prev)=>
      prev== "Disponible"? "En clase":"Disponible");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil Académico</Text>

      <TarjetaPerfil
        nombre="Andrea Benavides"
        ciudad="Pasto"
        programa="Ingeniería de Sistemas"
      />

      <Text style={styles.estado}>Estado actual: {estado}</Text>

      <Pressable style={styles.botonSecundario} onPress={cambiarEstado}>
        <Text style={styles.botonTexto}>Cambiar estado</Text>
      </Pressable>

      <Pressable
        style={styles.botonPrincipal}
        onPress={() =>
          router.push({
            pathname: "/detalle",
            params: {
              nombre: "Andrea Benavides",
              ciudad: "Pasto",
              programa: "Ingeniería de Sistemas",
              estado: estado,
            },
          })
        }
      >
        <Text style={styles.botonTexto}>Ir a Detalle</Text>
      </Pressable>
    </View>
  );
}


const styles=StyleSheet.create(
{

   container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
    justifyContent: "center",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },

  info: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 4,
  },

  estado: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 15,
    textAlign: "center",
  },

  botonPrincipal: {
    backgroundColor: "#111827",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  botonSecundario: {
    backgroundColor: "#6b7280",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
}
)
/*
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil Académico</Text>

      <TarjetaPerfil
        nombre="Andrea Benavides"
        ciudad="Pasto"
        programa="Ingeniería de Sistemas"
      />

      <Text style={styles.estado}>Estado actual: {estado}</Text>

      <Pressable style={styles.botonSecundario} onPress={cambiarEstado}>
        <Text style={styles.botonTexto}>Cambiar estado</Text>
      </Pressable>

      <Pressable
        style={styles.botonPrincipal}
        onPress={() =>
          navigation.navigate("Detalle", {
            nombre: "Andrea Benavides",
            ciudad: "Pasto",
            programa: "Ingeniería de Sistemas",
            estado: estado,
          })
        }
      >
        <Text style={styles.botonTexto}>Ver detalle</Text>
      </Pressable>
    </View>
  );
}
//PANTALLA 2
function DetalleScreen({route, navigation}){
  const{nombre, ciudad, programa, estado}=route.params;
  return (
    <View style={styles.container}> 
      <text style={styles.nombre}>{nombre} </text>
      <text style={styles.ciudad}>{ciudad} </text>
      <text style={styles.programa}>{programa} </text>
    </View>
  )
}

const styles=StyleSheet.create(
{

   container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
    justifyContent: "center",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },

  info: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 4,
  },

  estado: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 15,
    textAlign: "center",
  },

  botonPrincipal: {
    backgroundColor: "#111827",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  botonSecundario: {
    backgroundColor: "#6b7280",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
}
)  */