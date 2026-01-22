import coffee2 from "@/assets/images/coffees/coffee2.jpg";
import { Colors } from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Alert,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const contact = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme == "dark" ? Colors.dark : Colors.light;
  const shopAddres = "6000 Kecskemét Bethlen körút 57";
  const emailContact = "asdfasdfasdfasdfasdfa";
  const phone = "asdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdf";

  const Container = Platform.OS == "web" ? ScrollView : SafeAreaView;
  const handleMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      shopAddres
    )}`;
    Linking.openURL(url);
  };

  const handleEmail = () => {
    const subject = "Kapcsolatfelvétel";
    const body = "Szeretnék érdeklődni a szolgáltatásaitokkal kapcsolatban.";

    const url = `mailto:${emailContact}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    Linking.openURL(url).catch(() =>
      Alert.alert("Hiba", "Nem sikerült megnyitni az e-mail klienset.")
    );
  };
  const handlePhone = async () => {
    const phoneUrl =
      Platform.OS === "web" ? `tel:${phone}` : `telprompt:${phone}`;

    const supported = await Linking.canOpenURL(phoneUrl);

    if (!supported) {
      Alert.alert("Hiba", "A hívás nem támogatott ezen az eszközön.");
      return;
    }

    Linking.openURL(phoneUrl);
  };

  return (
    <Container style={styles.container}>
      <Image style={styles.image} source={coffee2} />
      <View>
        <Text style={[styles.text, { color: theme.text }]}>
          {" "}
          Kérdése van szolgáltatásainkkal kapcsolatban, vagy ajánlatot szeretne
          kérni? Szakértő csapatunk készséggel áll rendelkezésére. Töltse ki az
          alábbi űrlapot, vagy keressen minket közvetlen elérhetőségeinken!
        </Text>
        <View style={styles.infoBox}>
          <Pressable onPress={handleMap}>
            <Text style={[styles.text, { color: theme.text }]}>
              <Feather name="map-pin" size={24} color="orange" />
              {shopAddres}
            </Text>
          </Pressable>
          <View style={styles.infoBox}>
            <Pressable onPress={handlePhone}>
              <Text style={[styles.text, { color: theme.text }]}>
                <Feather name="phone" size={24} color="orange" />
                {phone}
              </Text>
            </Pressable>
          </View>

          <View style={styles.infoBox}>
            <Pressable onPress={handleEmail}>
              <Text style={[styles.text, { color: theme.text }]}>
                <Feather name="mail" size={24} color="orange" />
                {emailContact}
              </Text>
            </Pressable>
          </View>
        </View>
        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert("Message", "Köszönjük, hogy írtál nekünk!")
          }
        >
          <Text style={[styles.buttonText, { color: theme.text }]}>
            Küldj özenetet!
          </Text>
        </Pressable>
      </View>
    </Container>
  );
};

export default contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    height: 200,
    width: "100%",
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 10,
    padding: 5,
  },
  infoBox: {
    padding: 0,
    margin: 0,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    backgroundColor: "rgba(65,58,58,1)",
    marginHorizontal: 20,
  },
  buttonText: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
