import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { BlurView } from "expo-blur";
import { Weather } from "@/types/weather";

type Props = {
  weather: Weather;
};

export default function WeatherCard({ weather }: Props) {
  const iconUrl = weather.icon
    ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png`
    : null;
  const { width } = useWindowDimensions();
  const isNarrow = width < 420;

  return (
    <BlurView
      intensity={60}
      tint="light"
      style={[styles.card, isNarrow ? styles.cardNarrow : null]}
    >
      {iconUrl && (
        <Image
          source={{ uri: iconUrl }}
          style={[styles.icon, isNarrow ? styles.iconNarrow : null]}
        />
      )}
      <View style={styles.info}>
        <Text style={styles.city}>{weather.city}</Text>
        <Text style={styles.temp}>
          {weather.tempC}°C / {weather.tempF}°F
        </Text>
        <Text style={styles.desc}>{weather.description}</Text>
        <Text style={styles.humidity}>Humidity: {weather.humidity}%</Text>
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(44, 44, 44, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 1)",
    overflow: "hidden",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 6,
    backdropFilter: "blur(6px)",
  },
  icon: {
    width: 64,
    height: 64,
    marginRight: 12,
  },
  iconNarrow: {
    width: 56,
    height: 56,
    marginRight: 10,
    alignSelf: "center",
    marginBottom: 6,
  },
  info: {},
  cardNarrow: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  city: { fontSize: 20, fontWeight: "700" },
  temp: { fontSize: 18, marginTop: 6 },
  desc: { color: "#555", marginTop: 6 },
  humidity: { color: "#777", marginTop: 6 },
});
