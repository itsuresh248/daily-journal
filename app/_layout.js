import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';
import { View } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { useRef } from 'react';

export default function RootLayout() {
  const ref = useRef();
  let [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
  });

  if (!fontsLoaded) {
    return <View />; // Or a loading spinner
  }

  const captureScreenshot = async (screenName) => {
    try {
      const uri = await ref.current.capture();
      console.log(`SCREENSHOT_START:${screenName}`);
      console.log(uri);
      console.log(`SCREENSHOT_END:${screenName}`);
    } catch (e) {
      console.error("Oops, something went wrong", e);
    }
  };

  return (
    <ViewShot ref={ref} style={{ flex: 1 }} options={{ format: "jpg", quality: 0.9 }}>
      <StatusBar style="auto" />
      <Stack screenOptions={{
        headerShown: false,
        // Pass the capture function to each screen
        // This is a hacky way to do this for verification purposes
        // A better solution would be to use a context provider
        capture: captureScreenshot
      }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="journal" />
        <Stack.Screen name="goals" />
        <Stack.Screen name="affirmations" />
        <Stack.Screen name="progress" />
      </Stack>
    </ViewShot>
  );
}