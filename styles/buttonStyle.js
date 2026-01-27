import { StyleSheet } from "react-native";

export const buttonStyle = StyleSheet.create({
button: {
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderRadius: 15,
  backgroundColor: "rgba(43, 40, 40, 1)", // sötétszürke gomb
  marginTop: 8,
  maxWidth: "90%",
  alignSelf: "center",

  // iOS árnyék
  shadowColor: "#d6975b8c",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.3,
  shadowRadius: 4,

  // Android árnyék
  elevation: 5,
},

    buttonText:{
        fontSize:12,
   textAlign: "center",
    color: "#FFA500", // világos narancssárga szöveg
    fontWeight: "600",
    }
})