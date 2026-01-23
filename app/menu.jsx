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
    width: "95%",
    marginHorizontal: "auto",
    marginVertical: 10,
    backgroundColor: "orange",
  },
  image: {
    width: 100,
    height: 100,
  },
  row: {
    flex: 1,
    flexDirection: "row-reverse",
  },
});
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
              <View style={{flex:1, flexDirection:"column"}}>
                         <Text style={[styles.item, { color: theme.text, fontWeight:600 }]}>
                {item.name}
              </Text>
              <Text style={[styles.item, { color: "#7c7c7cff", fontSize:14, minHeight:"auto",minWidth:"auto",flex:1 }]}>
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
