import React, { useState } from "react";
import { View, Text, Alert, StyleSheet } from "react-native";
import { Button } from "react-native-paper";
import { Card } from "@rneui/themed";
import { Camera, CameraType } from "react-native-camera-kit";
import ReactNativeBiometrics from "react-native-biometrics";
import Geolocation from "react-native-geolocation-service";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";

const rnBiometrics = new ReactNativeBiometrics();

export default function App() {
  const [showCamera, setShowCamera] = useState(false);
  const [location, setLocation] = useState("");

  const openCamera = async () => {
    const result = await request(PERMISSIONS.IOS.CAMERA);

    if (result === RESULTS.GRANTED) {
      setShowCamera(true);
    } else {
      Alert.alert("Camera permission denied");
    }
  };

  const checkBiometric = async () => {
    const { available } = await rnBiometrics.isSensorAvailable();

    if (!available) {
      Alert.alert("Biometric not available");
      return;
    }

    const result = await rnBiometrics.simplePrompt({
      promptMessage: "Authenticate",
    });

    if (result.success) {
      Alert.alert("Success", "Biometric authenticated");
    }
  };

  const getLocation = async () => {
    const permission = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

    if (permission === RESULTS.GRANTED) {
      Geolocation.getCurrentPosition(
        position => {
          const coords =
            position.coords.latitude +
            " , " +
            position.coords.longitude;

          setLocation(coords);
        },
        error => Alert.alert(error.message),
        { enableHighAccuracy: true }
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Native Feature Demo</Text>

      <Card>
        <Card.Title>Camera</Card.Title>
        <Button mode="contained" onPress={openCamera}>
          Open Camera
        </Button>
      </Card>

      <Card>
        <Card.Title>Biometric</Card.Title>
        <Button mode="contained" onPress={checkBiometric}>
          Authenticate
        </Button>
      </Card>

      <Card>
        <Card.Title>Location</Card.Title>
        <Button mode="contained" onPress={getLocation}>
          Get Location
        </Button>

        <Text>{location}</Text>
      </Card>

      {showCamera && (
        <Camera
          style={{ height: 300 }}
          cameraType={CameraType.Front}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
  },
});