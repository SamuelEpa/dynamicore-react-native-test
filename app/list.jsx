import  { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import { Colors } from "../constants/Colors";

const ListScreen = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (!newItem.trim()) {
      Alert.alert("Escribe un nombre para el elemento.");
      return;
    }
    setItems((prev) => [newItem.trim(), ...prev]);
    setNewItem("");
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.listItem}>
      <Text style={styles.listIndex}>
        {index + 1}.
      </Text>
      <Text style={styles.listText}>
        {item}
      </Text>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ width: "100%", alignItems: "center" }}
      >
        <View style={styles.card}>
          <Text style={styles.heading}>
            Lista de elementos
          </Text>

          <View style={styles.formRow}>
            <TextInput
              placeholder="Nuevo elemento"
              placeholderTextColor={Colors.muted}
              value={newItem}
              onChangeText={setNewItem}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={addItem}
            />
            <Pressable
              style={styles.addButton}
              onPress={addItem}>
              <Text style={styles.addButtonText}>
                Agregar
              </Text>
            </Pressable>
          </View>

          <FlatList
            data={items}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
            ListEmptyComponent={<Text style={styles.empty}>No hay elementos todavía</Text>}
            contentContainerStyle={{ paddingVertical: 8 }}
          />

          <View style={styles.footer}>
            <Link
              href="/"
              style={styles.backLink}>
              ← Volver
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  card: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
    color: Colors.text
  },
  formRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
    alignItems: "center"
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#fafafa",
    color: Colors.text,
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: Colors.primary,
    borderRadius: 10,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600"
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9"
  },
  listIndex: {
    width: 28,
    color: Colors.muted,
    fontWeight: "600"
  },
  listText: {
    flex: 1,
    color: Colors.text
  },
  empty: {
    textAlign: "center",
    color: Colors.muted,
    paddingVertical: 16
  },
  footer: {
    marginTop: 10,
    alignItems: "flex-start"
  },
  backLink: {
    color: Colors.text,
    paddingVertical: 6,
    paddingHorizontal: 8
  },
});

export default ListScreen;