import MaterialIcons from "@expo/vector-icons/build/MaterialIcons";
import { Pressable, StyleSheet } from "react-native";
import { globalStyle } from "../../GlobalStyles";

interface IFloatingActionButton {
    iconName: 'add' | 'list',
    onPress: () => void,
};

export default function FloatingActionButton({iconName, onPress}: IFloatingActionButton) {
    return (
        <Pressable android_ripple={globalStyle.androidRipple} style={{ ...styles.button, right: 5, bottom: 5 }} onPress={onPress}>
            <MaterialIcons name={iconName} size={28} color="black" />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        position: 'absolute',
        backgroundColor: 'lightgrey',
        borderRadius: 28,
        width: 56,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        ...globalStyle.shadow,
    },
});
