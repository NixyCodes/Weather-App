import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
  useWindowDimensions,
  Platform,
} from "react-native";

type Props = {
  onSubmit: (city: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  onSubmit,
  placeholder = "Search city",
}: Props) {
  const [value, setValue] = useState("");
  const { width } = useWindowDimensions();
  const isNarrow = width < 420;

  function submit() {
    const v = value.trim();
    if (!v) return;
    onSubmit(v);
  }

  return (
    <View style={[styles.container, isNarrow ? styles.containerNarrow : null]}>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        style={[styles.input, isNarrow ? styles.inputNarrow : null]}
        placeholderTextColor="#000000ff"
        selectionColor="#000"
        // Android-specific props for better visibility and behavior
        underlineColorAndroid="transparent"
        textAlignVertical="center"
        returnKeyType="search"
        onSubmitEditing={submit}
        accessible
        accessibilityLabel="City search input"
      />
      <Pressable
        onPress={submit}
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
          isNarrow ? styles.buttonNarrow : null,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Search city"
      >
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 2,
    width: 300,
    height: 90,
    paddingHorizontal: 8,
  },
  containerNarrow: {
    flexDirection: "column",
    alignItems: "stretch",
  },
  input: {
    flex: 1,
    padding: Platform.select({ ios: 1, default: 1 }),
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#000000ff",
    marginRight: 8,
    backgroundColor: "#ffffffff",
    color: "#000",
  },
  inputNarrow: {
    marginRight: 0,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 90,
    alignItems: "center",
  },
  buttonNarrow: {
    width: "100%",
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});
