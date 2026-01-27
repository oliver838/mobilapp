import { Colors } from "@/constants/theme";
import { Image } from "expo-image";
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { coffees } from "../constants/coffees";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const menu = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme == "dark" ? Colors.dark : Colors.light;
  const Container = Platform.OS == "web" ? ScrollView : SafeAreaView;
  const separator = <View style={styles.separator} />;
  const footer = (
    <View style={{ color: theme.text, marginHorizontal: "auto" }}>
      <Text style={{ color: theme.text }}>End of Menus</Text>
    </View>
  );
  return (
    <Container
      style={[styles.mainContainer, { backgroundColor: theme.background }]}
    >
      <View style={styles.container}>
        <FlatList
          data={coffees}
          ItemSeparatorComponent={separator}
          ListFooterComponent={footer}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Image
                style={styles.image}
                source={item.image}
                placeholder={{ blurhash }}
                contentFit="cover"
                transition={1000}
              />

              <View style={{ flex: 1, flexDirection: "column", padding: 10 }}>
                <Text
                  style={{
                    color: theme.text,
                    fontWeight: "600",
                    fontSize: 18,
                    marginBottom: 10,
                    textDecorationLine:"underline"

                  }}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    color: "#7c7c7cff",
                    fontSize: 14,
                    lineHeight: 20, // fontos, hogy ne vágja félbe
                  }}
                >
                  {item.description}
                </Text>
              </View>
            </View>
          )}
        />
      </View>
    </Container>
  );
};

export default menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
  },
  mainContainer: {
    flex: 1,
  },
  item: {
    padding: 10,
    fontSize: 18,
    height: 44,
  },
  separator: {
    height: 1,
    width: "50%",
    marginHorizontal: "auto",
    marginVertical: 15,
    backgroundColor: "orange",
  },
  image: {
    width: 100,
    minHeight:100,
    height: "auto",
    
  },
  row: {
    flex: 1,
    margin: 10,
    marginLeft:20,
    marginRight:20,
    overflow: "hidden",
    flexDirection: "row-reverse",
    borderStyle: "solid",
    borderColor: "orange",
    borderRadius: 20,
    borderWidth: 1,
  },
});
