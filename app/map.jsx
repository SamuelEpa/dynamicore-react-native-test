import { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import { Colors } from "../constants/Colors";

const MapScreen = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);

  const obtenerUbicacion = async () => {
    try {
      setLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "No podemos mostrar el mapa sin acceso a la ubicación.");
        setLoading(false);
        return
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      }).catch(async () => {
        return await Location.getLastKnownPositionAsync({});
      });

      console.log("posición obtenida:", pos);

      if (pos && pos.coords) {
        const coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setLocation(coords);
      } else {
        Alert.alert("Error", "No se pudo obtener ninguna coordenada. Intenta de nuevo.");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Ocurrió un fallo al intentar localizar el dispositivo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerUbicacion();
  }, []);

  useEffect(() => {
    if (location && mapRef.current) {
      mapRef.current.animateToRegion({
        ...location,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  }, [location]);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>
          Ubicación Actual
        </Text>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color={Colors.primary} />
            <Text style={{ color: Colors.text, marginTop: 10 }} />
          </View>
        ) : location ? (
          <View style={styles.mapWrapper}>
            <MapView
              ref={mapRef}
              style={styles.map}
              showsUserLocation={true}
              showsMyLocationButton={true}
              initialRegion={{
                ...location,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={location}
                title="Estás aquí"
                pinColor="red" />
            </MapView>
          </View>
        ) : (
          <TouchableOpacity
            onPress={obtenerUbicacion}
            style={styles.retryButton}>
            <Text style={{ color: '#fff' }}
            >
              Reintentar obtener ubicación
            </Text>
          </TouchableOpacity>
        )}

        <Link
          href="/"
          style={styles.backLink}>
          ← Volver
        </Link>
      </View>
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
    height: "80%",
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    fontWeight: "700",
    fontSize: 18,
    color: Colors.text,
    marginBottom: 10
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  mapWrapper: {
    width: "100%",
    flex: 1,
    borderRadius: 12,
    overflow: "hidden"
  },
  map: {
    flex: 1
  },
  retryButton: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 8,
    marginTop: 20
  },
  backLink: {
    marginTop: 12,
    color: Colors.text
  },
});


export default MapScreen;