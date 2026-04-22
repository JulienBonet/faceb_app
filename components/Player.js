import { useState, useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Audio } from "expo-av";

export default function Player() {
  const soundRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const streamUrl = "https://ecmanager6.pro-fhi.net:1405/stream";

  async function handlePlayPause() {
    try {
      // CAS 1 : pas encore créé
      if (!soundRef.current) {
        const { sound } = await Audio.Sound.createAsync(
          { uri: streamUrl },
          {
            shouldPlay: true,
            isLooping: false,
          }
        );

        soundRef.current = sound;
        setPlaying(true);
        return;
      }

      // CAS 2 : déjà créé
      if (playing) {
        await soundRef.current.pauseAsync();
        setPlaying(false);
      } else {
        await soundRef.current.playAsync();
        setPlaying(true);
      }
    } catch (e) {
      console.log("Audio error:", e);
    }
  }

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    };
  }, []);
  

  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>Radio Face B 🎧</Text> */}

      <TouchableOpacity style={styles.button} onPress={handlePlayPause}>
        <Text style={styles.buttonText}>
          {playing ? "Pause" : "Play"}
        </Text>
      </TouchableOpacity>

      {/* <Text style={styles.live}>🔴 LIVE</Text> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },
  button: {
    backgroundColor: "#111",
    padding: 20,
    borderRadius: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
  },
  live: {
    marginTop: 20,
    color: "red",
    fontWeight: "bold",
  },
});