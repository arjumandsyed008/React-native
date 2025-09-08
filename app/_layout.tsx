import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      initialRouteName="screens/LoginScreen"
      screenOptions={{ headerTitleAlign: 'center' }}
    >
      <Stack.Screen name="screens/LoginScreen" options={{ title: 'Login' }} />
      <Stack.Screen name="screens/PostsScreen" options={{ title: 'Posts' }} />
      <Stack.Screen name="screens/DetailsScreen" options={{ title: 'Post Details' }} />
      <Stack.Screen name="screens/CounterScreen" options={{ title: 'Counter' }} />
    </Stack>
  );
}
