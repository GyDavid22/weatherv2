import { StyleSheet } from "react-native";

export const globalStyle = StyleSheet.create({
  textColor: {
    color: 'white',
    fontSize: 20,
  },
  androidRipple: {
    color: 'darkgray',
  },
  shadow: {
    elevation: 5, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  smallRadius: {
    borderRadius: 10,
  },
  bigRadius: {
    borderRadius: 20,
  },
});