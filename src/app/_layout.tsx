import { colors } from "@/styles/colors";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Stack } from "expo-router/stack";
import React from "react";
import { View } from "react-native";

export default function Layout() {
    const backgroundColor = colors.gray[1000];
    const router = useRouter();

    const [ready, setReady] = React.useState(false);

    React.useEffect(() => {
      (async () => {
        try {
          const initial = await Linking.getInitialURL();
          if (initial) {
            const path = initial.split('?')[0];
            if (path.includes('/add') || path.includes('/register')) {
              try { router.replace('/' as unknown as any); } catch (e) { /* ignore */ }
            }
          }
        } catch (e) {
        } finally {
          setReady(true);
        }
      })();
    }, []);

    if (!ready) {
      return <View style={{ flex: 1, backgroundColor }} />;
    }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor},
      }}
    >
    </Stack>
  );
}