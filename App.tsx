import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import IntroScreen from "./src/screens/IntroScreen";
import ContactUsScreen from "./src/screens/ContactUsScreen";
import HomeScreen from "./src/screens/HomeScreen";
import PaymentScreen from "./src/screens/PaymentScreen";
import SplashScreen from "./src/screens/SplashScreen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { s } from "react-native-size-matters";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.mainScroll}
        >
          {/* Intro Screen */}
          {/* <IntroScreen /> */}

          {/* Contact us Screen */}
          {/* <ContactUsScreen /> */}

          {/* Home Screen */}
          {/* <HomeScreen /> */}

          {/* Payment Screen */}
          {/* <PaymentScreen /> */}

          {/* Splash Screen */}
          <SplashScreen />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainScroll: {
    flex: 1,
    paddingBottom: s(25),
  },
});
