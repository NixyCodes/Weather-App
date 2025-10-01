import {
  StyleSheet,
  ViewStyle,
  TextStyle,
  ImageBackground,
  ImageStyle,
} from "react-native";
import { useEffect, useState } from "react";
import Constants from "expo-constants";

import { Text, View } from "@/components/Themed";
import { Weather } from "@/types/weather";
import { fetchWeatherByCoords, fetchWeatherByCity } from "@/app/lib/weather";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";

export default function TabOneScreen() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [forecast, setForecast] = useState<Array<any>>([
    { day: "Today", high: 24, low: 18, icon: "☀️" },
    { day: "Tomorrow", high: 26, low: 19, icon: "⛅" },
    { day: "Wed", high: 23, low: 17, icon: "🌧️" },
    { day: "Thu", high: 25, low: 20, icon: "☀️" },
    { day: "Fri", high: 22, low: 16, icon: "⛈️" },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDefault() {
      const extra =
        (Constants.expoConfig && (Constants.expoConfig as any).extra) || {};
      const lat =
        parseFloat(extra.defaultLat) ||
        parseFloat(process.env.DEFAULT_LAT || "");
      const lon =
        parseFloat(extra.defaultLon) ||
        parseFloat(process.env.DEFAULT_LON || "");
      if (!lat || !lon) {
        setError("No default coordinates configured");
        return;
      }
      try {
        setLoading(true);
        const w = await fetchWeatherByCoords(lat, lon);
        setWeather(w);
      } catch (e: any) {
        setError(e?.message || "Failed to fetch weather");
      } finally {
        setLoading(false);
      }
    }
    loadDefault();
  }, []);

  // search handler
  async function onSearchCity(city: string) {
    setError(null);
    try {
      setLoading(true);
      const w = await fetchWeatherByCity(city);
      setWeather(w);
    } catch (e: any) {
      setError(e?.message || "Failed to fetch weather for city");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ImageBackground
      source={require("@/assets/images/bg.png")}
      style={styles.container}
      imageStyle={styles.bgImage}
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
        {/* Search */}
        <View style={styles.searchSection}>
          <View style={styles.glassSmall}>
            <SearchBar onSubmit={onSearchCity} />
          </View>
        </View>

        {/* Current Weather Card */}
        <View style={[styles.glassLarge, styles.currentCard]}>
          {weather ? (
            <>
              <Text style={styles.location}>{weather.city}</Text>
              <View style={styles.currentRow}>
                <Text style={styles.bigIcon}>{weather.icon ? "" : "🌤️"}</Text>
                <View style={styles.currentMain}>
                  <Text style={styles.currentTemp}>{weather.tempC}°</Text>
                  <Text style={styles.currentCond}>{weather.description}</Text>
                </View>
              </View>

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailEmoji}>💧</Text>
                  <Text style={styles.detailLabel}>Humidity</Text>
                  <Text style={styles.detailValue}>{weather.humidity}%</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailEmoji}>💨</Text>
                  <Text style={styles.detailLabel}>Wind Speed</Text>
                  <Text style={styles.detailValue}>-- km/h</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailEmoji}>☀️</Text>
                  <Text style={styles.detailLabel}>UV Index</Text>
                  <Text style={styles.detailValue}>--</Text>
                </View>
              </View>
            </>
          ) : (
            <Text style={{ color: "#fff" }}>No weather data</Text>
          )}
        </View>

        {/* 5-Day Forecast */}
        <View style={[styles.glassLarge, styles.forecastWrap]}>
          <Text style={styles.forecastTitle}>5-Day Forecast</Text>
          <View style={styles.forecastGrid}>
            {(forecast || []).map((d, i) => (
              <View key={i} style={styles.forecastCard}>
                <Text style={styles.forecastDay}>{d.day}</Text>
                <Text style={styles.forecastIcon}>{d.icon}</Text>
                <Text style={styles.forecastHigh}>{d.high}°</Text>
                <Text style={styles.forecastLow}>{d.low}°</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Last updated: {new Date().toLocaleTimeString()}
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

type Styles = {
  container: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  header: ViewStyle;
  searchSection: ViewStyle;
  glassSmall: ViewStyle;
  glassLarge: ViewStyle;
  currentCard: ViewStyle;
  location: TextStyle;
  currentRow: ViewStyle;
  bigIcon: TextStyle;
  currentMain: ViewStyle;
  currentTemp: TextStyle;
  currentCond: TextStyle;
  detailsGrid: ViewStyle;
  detailItem: ViewStyle;
  detailEmoji: TextStyle;
  detailLabel: TextStyle;
  detailValue: TextStyle;
  forecastWrap: ViewStyle;
  forecastTitle: TextStyle;
  forecastGrid: ViewStyle;
  forecastCard: ViewStyle;
  forecastDay: TextStyle;
  forecastIcon: TextStyle;
  forecastHigh: TextStyle;
  forecastLow: TextStyle;
  footer: ViewStyle;
  footerText: TextStyle;
  separator: ViewStyle;
  searchWrap: ViewStyle;
  cardWrap: ViewStyle;
  bgImage: ImageStyle;
  overlay: ViewStyle;
  content: ViewStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  searchWrap: {
    width: "100%",
    paddingHorizontal: 12,
  },
  cardWrap: {
    width: "90%",
    marginTop: 12,
  },
  bgImage: {},
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 8,
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  searchSection: {
    width: "100%",
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  glassSmall: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    marginBottom: 14,
  },
  glassLarge: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    width: "92%",
    alignItems: "center",
    marginVertical: 12,
  },
  currentCard: {
    marginBottom: 20,
  },
  location: { fontSize: 22, fontWeight: "700", color: "#fff" },
  currentRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  bigIcon: { fontSize: 48, marginRight: 12 },
  currentMain: { alignItems: "flex-start" },
  currentTemp: { fontSize: 40, fontWeight: "700", color: "#fff" },
  currentCond: { color: "rgba(255,255,255,0.85)" },
  detailsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 12,
  },
  detailItem: { alignItems: "center", flex: 1 },
  detailEmoji: { fontSize: 22 },
  detailLabel: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  detailValue: { color: "#fff", fontWeight: "600" },
  forecastWrap: { marginTop: 8, width: "100%" },
  forecastTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
  },
  forecastGrid: { flexDirection: "row", justifyContent: "space-between" },
  forecastCard: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: 8,
    alignItems: "center",
    flex: 1,
    marginRight: 12,
    marginBottom: 10,
  },
  forecastDay: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  forecastIcon: { fontSize: 20, marginVertical: 6 },
  forecastHigh: { color: "#fff", fontWeight: "700" },
  forecastLow: { color: "rgba(255,255,255,0.6)" },
  footer: { marginTop: 12 },
  footerText: { color: "rgba(255,255,255,0.6)" },
});
