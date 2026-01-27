import { Colors } from "@/constants/theme";
import { Image } from "expo-image";
import { Link } from "expo-router";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { coffees } from "../constants/coffees";
import { buttonStyle } from "../styles/buttonStyle";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const Menu = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;

  const separator = <View style={styles.separator} />;
  const footer = (
    <View style={{ alignItems: "center", paddingVertical: 20 }}>
      <Text style={{ color: theme.text }}>End of Menus</Text>
    </View>
  );

  return (
    <Container style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <FlatList
        data={coffees}
        ItemSeparatorComponent={() => separator}
        ListFooterComponent={footer}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image
              style={styles.image}
              source={item.image}
              placeholder={{ blurhash }}
              contentFit="cover"
              transition={500}
            />
            <View style={styles.textContainer}>
              <Text style={[styles.nameText, { color: theme.text, textAlign:"center" }]}>{item.name}</Text>
              <Link href={`/modal/${item.id}`} asChild>
                <Pressable style={buttonStyle.button}>
                  <Text style={buttonStyle.buttonText}>More details...</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        )}
      />
    </Container>
  );
};

export default Menu;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: 20, // oldalsó margó
  },
  row: {
    flexDirection: "row-reverse",
    borderWidth: 1,
    borderRadius: 20,
    borderColor: "orange", // marad a narancssárga
    overflow: "hidden",
    marginVertical: 10,
    backgroundColor: "#1a1a1a", // sötét háttér
  },
  image: {
    width: 100,
    height: "100%", // a szöveg magasságához igazodik
    aspectRatio: 1,
  },
  textContainer: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
  },
  nameText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    textDecorationLine: "underline",
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  separator: {
    height: 1,
    width: "50%",
    marginVertical: 10,
    alignSelf: "center",
    backgroundColor: "orange", // narancssárga separator
  },
});
