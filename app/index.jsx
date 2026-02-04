import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import ThemedView from "../components/ThemedView";
import { Colors } from "../constants/Colors";

const HomeScreen = () => {
  const router = useRouter();

  return (
    <ThemedView style={styles.safe}>
      <View style={styles.container}>
        <Image source={require("../assets/dynamicoreLogo.jpg")} style={styles.img} />

        <Text style={styles.title}>Welcome!</Text>

        <View style={styles.buttons}>
          <Pressable
            onPress={() => router.push("/list")}
            style={({ pressed }) => [
              styles.button,
              styles.buttonWhite,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.buttonText, { color: Colors.text }]}>Ver Lista</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/map")}
            style={({ pressed }) => [
              styles.button,
              styles.buttonPrimary,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.buttonText, { color: "#fff" }]}> Ver Mapa</Text>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  safe: { alignItems: "center", justifyContent: "center" },
  container: {
    width: "100%",
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  img: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    borderRadius: 16,
  },
  title: { fontSize: 22, fontWeight: "700", color: Colors.text },
  buttons: {
    marginTop: 6,
    width: "100%",
    maxWidth: 420,
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  buttonWhite: {
    backgroundColor: Colors.cardBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonPrimary: {
    backgroundColor: Colors.primary,
  },
  buttonText: {
    fontWeight: "600",
  },
  pressed: { opacity: 0.85 },
});


export default HomeScreen;