import { Button } from "react-native";

import { ThemedView } from "@/components/ThemedView";
import { useEffect, useState } from "react";

export default function HomeScreen() {
  const [triggeted, setTriggered] = useState(false);
  useEffect(() => {
    (async () => {
      // fetch data from jsonplaceholder.typicode.com/posts
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      console.log(data);
    })();
  }, [triggeted]);

  return (
    <ThemedView
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "red",
      }}
    >
      <Button
        title="Fetch Data"
        onPress={() => setTriggered((prev) => !prev)}
      />
    </ThemedView>
  );
}
