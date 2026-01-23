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
import { buttonStyle } from "../../styles/buttonStyle";

const contact = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme == "dark" ? Colors.dark : Colors.light;
  const shopAddres = "6000 Kecskemét Bethlen körút 57";
  const emailContact = "markogyapjas@gmail.com";
  const phone = "06 70 540 1613";

  const Container = Platform.OS == "web" ? ScrollView : SafeAreaView;
  const handleMap = () => {
    const adress= encodeURIComponent(shopAddres)
    const url = Platform.select({
      ios:`maps:0,0?q=${adress}`,
      android:`geo:0,0?q=${adress}`,
      default:`https://www.google.com/maps/search/?api=1?query=${adress}`,
    })


    Linking.openURL(url).catch(()=>Alert.alert('Error','Could not open map!') );
  };

  const handleEmail = () => {

    const subject = encodeURIComponent('Coffee shop Inquiry')
    Linking.openURL(`mailto:${emailContact}?subject=${subject}`).catch(()=>Alert.alert('Error','Could not mail app!'))
  };
  const handlePhone = async () => {
    Linking.openURL(`tel:${phone}`).catch(()=>Alert.alert('Error', 'Could not open phone app'))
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
            <View style={styles.infoRow}>
              <Feather name="map-pin" size={24} color="orange" />
              <Text style={[styles.text, { color: theme.text }]}>
                {shopAddres}
              </Text>
            </View>
          </Pressable>

          <View style={styles.infoBox}>
            <Pressable onPress={handlePhone}>
              <View style={styles.infoRow}>
                <Feather name="phone" size={24} color="orange" />
                <Text style={[styles.text, { color: theme.text }]}>
                  {phone}
                </Text>
              </View>
            </Pressable>
          </View>

          <View style={styles.infoBox}>
            <Pressable onPress={handleEmail}>
              <View style={styles.infoRow}>
                <Feather name="mail" size={24} color="orange" />
                <Text style={[styles.text, { color: theme.text }]}>
                  {emailContact}
                </Text>
              </View>
            </Pressable>
          </View>
        </View>
        <Pressable
          style={buttonStyle.button}
          onPress={() =>
            Alert.alert("Message", "Köszönjük, hogy írtál nekünk!")
          }
        >
          <Text style={[buttonStyle.buttonText, { color: theme.text }]}>
            Küldj üzenetet!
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
  /*button: {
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
  },*/
  infoRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
