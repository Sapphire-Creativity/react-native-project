import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>

      <Link href="/onboarding" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Onboarding</Link>
      <Link href="/(auth)/sign-in" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Sign In</Link>
      <Link href="/(auth)/sign-up" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Sign up</Link>

      <Link href="/subscriptions/spotify" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Spotify Subscription</Link>
      <Link href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }} className="mt-4 rounded  bg-primary textwhite p-4 text-white">Claude Subscription</Link>



    </View>
  );
}