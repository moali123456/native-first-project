import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { s } from "react-native-size-matters";
import { useFonts } from "expo-font";
import IntroScreen from "./src/screens/IntroScreen";
import ContactUsScreen from "./src/screens/ContactUsScreen";
import HomeScreen from "./src/screens/HomeScreen";
import PaymentScreen from "./src/screens/PaymentScreen";
import SplashScreen from "./src/screens/SplashScreen";

import LoginScreen from "./src/screens/LoginScreen";
import GetStartedScreen from "./src/screens/GetStartedScreen";
import SecondHomePageScreen from "./src/screens/SecondHomePageScreen";

export default function App() {
  const [fontsLoaded] = useFonts({
    "Montserrat-Regular": require("./src/assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Medium": require("./src/assets/fonts/Montserrat-Medium.ttf"),
    "Montserrat-SemiBold": require("./src/assets/fonts/Montserrat-SemiBold.ttf"),
    "Montserrat-Bold": require("./src/assets/fonts/Montserrat-Bold.ttf"),
    "Montserrat-Black": require("./src/assets/fonts/Montserrat-Black.ttf"),
    "Poppins-Regular": require("./src/assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("./src/assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("./src/assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("./src/assets/fonts/Poppins-Bold.ttf"),
    "Poppins-Black": require("./src/assets/fonts/Poppins-Black.ttf"),
  });

  if (!fontsLoaded) return null;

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
          {/* <SplashScreen /> */}

          {/* Login Screen */}
          {/* <LoginScreen /> */}

          {/* Get Started Screen */}
          {/* <GetStartedScreen /> */}

          {/* Second home page */}
          <SecondHomePageScreen />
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
    //paddingBottom: s(25),
  },
});
