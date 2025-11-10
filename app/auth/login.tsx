import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Google from "expo-auth-session/providers/google";
import { auth } from "../firebaseConfig";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { router } from "expo-router";

export default function Login() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com",
    iosClientId: "YOUR_IOS_CLIENT_ID.apps.googleusercontent.com",
    expoClientId: "YOUR_EXPO_CLIENT_ID.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential).then(() => {
        router.replace("/(tabs)");
      });
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 👋</Text>
      
      <TouchableOpacity style={styles.googleBtn} onPress={() => promptAsync()}>
        <Text style={styles.btnText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Add Facebook later */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 40 },
  googleBtn: {
    backgroundColor: "#4285F4",
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  btnText: { color: "white", fontSize: 18, fontWeight: "600" },
});
