// import { View } from "react-native";
import Player from "../../components/Player";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function HomeScreen() {
  const [track, setTrack] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      updateProgress();
    }, 1000);

    return () => clearInterval(interval);
  }, [track]);

  async function fetchData() {
    const res = await fetch(
      "https://ecmanager6.pro-fhi.net:1390/api/v2/history/?format=json&limit=5&offset=0&server=1"
    );
    const data = await res.json();

    setTrack(data.results[0]); // 🔥 morceau en cours
  }

  function updateProgress() {
    if (!track) return;

    const now = Date.now();
    const value = (now - track.ts) / track.length;

    setProgress(Math.min(value, 1));
  }

  if (!track) return null;

  return (
    <View style={styles.container}>
      <Header />
      
      <Text style={styles.radioTitle}>Radio Face B</Text>

      <Image
        source={{ uri: track.img_medium_url }}
        style={styles.cover}
      />

      <Text style={styles.trackTitle}>
        {track.author} - {track.title}
      </Text>

      {/* 🔥 PROGRESS BAR RÉELLE */}
      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressBar,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>
      <Player />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 60,
  },
  radioTitle: {
    color: "#0b0b0b",
    fontSize: 22,
    marginBottom: 20,
  },
  cover: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },
  trackTitle: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 20,
  },
  progressContainer: {
    width: "80%",
    height: 6,
    backgroundColor: "#333",
    borderRadius: 3,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "red",
  },
});

// export default function HomeScreen() {
//   return (
//     <View style={{ flex: 1, backgroundColor: "#fff" }}>
//       <Header />
//       <Player />
//     </View>
//   );
// }