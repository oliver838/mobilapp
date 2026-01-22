import bgImg from "@/assets/images/coffees/coffee1.jpg";
import { Ionicons } from '@expo/vector-icons';
import { Link } from "expo-router";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
const index = () => {
  return (
    <View style={styles.container}>
      <ImageBackground style={styles.image} resizeMode="cover" source={bgImg}>
        <Text style={styles.title}>Coffe Shop</Text>
        <Link href={`/contact`} style={{marginHorizontal:"auto"}} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonTxt}>Contact <Ionicons name="person" size={28}/></Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  );
};
export default index;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    margin: 20,
    color: "#fff",
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  link: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 100,
    textDecoration: "underline",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 5,
  },
  button: {
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 6,
    justifyContent: "center",
    alignItems:"center",
    width: 180,
  },
  buttonTxt: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    padding: 5,
    
  },
});
