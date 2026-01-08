import { hasDemoData, seedDemoData } from "@/src/application/seed";
import { initializeAuth } from "@/src/features/auth/services/auth-service";
import { getCurrentUser } from "@/src/features/users/services/user-service";
import { SplashShimmer } from "@/src/shared/components";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    if (!hasDemoData()) {
      seedDemoData();
    }

    initializeAuth();

    const currentUser = getCurrentUser();

    const timer = setTimeout(() => {
      if (currentUser) {
        router.replace("/(app)/(tabs)");
      } else {
        router.replace("/(auth)/login");
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView
      edges={["top"]}
      className="flex-1 items-center justify-center bg-white dark:bg-gray-900"
    >
      <SplashShimmer />
    </SafeAreaView>
  );
}
