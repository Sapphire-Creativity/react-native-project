import "@/global.css";
import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import {styled} from "nativewind"

const SafeAreaView = styled(RNSafeAreaView)
export default function App() {

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>

      <Link href="/onboarding" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Onboarding</Link>
      <Link href="/(auth)/sign-in" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Sign In</Link>
      <Link href="/(auth)/sign-up" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Go to Sign up</Link>

      <Link href="/subscriptions/spotify" className="mt-4 rounded  bg-primary textwhite p-4 text-white">Spotify Subscription</Link>
      <Link href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }} className="mt-4 rounded  bg-primary textwhite p-4 text-white">Claude Subscription</Link>



    </SafeAreaView>
  );
}