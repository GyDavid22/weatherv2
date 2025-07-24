import { Pressable, StyleSheet, Text, View } from "react-native"
import { globalStyle } from "../../../GlobalStyles";
import MaterialIcons from "@expo/vector-icons/build/MaterialIcons";
import { ILocationItem } from "../../../persistence/IAbstractStorage";
import { formatDisplayName } from "../../../feature/helper";

export interface IMainMenuCityItem {
    item: ILocationItem,
    onSelect: (item: ILocationItem) => void,
    onDelete: () => void,
    lastOne?: boolean,
};

export default function MainMenuCityItem({item, onSelect, onDelete, lastOne}: IMainMenuCityItem) {
    return (
        <Pressable android_ripple={globalStyle.androidRipple} style={{ ...styles.cardBase, ...(lastOne ? { marginBottom: 46 } : {})}} onPress={() => { onSelect(item); }}>
            <View style={{ flexDirection: 'row' }}>
                <Text style={styles.item}>{formatDisplayName(item.name, item.country, item.state)}</Text>
            </View>
            <Pressable android_ripple={globalStyle.androidRipple} style={{padding: 5}} onPress={onDelete}>
                <MaterialIcons name="delete" size={25} color="black" />
            </Pressable>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    cardBase: {
        flexDirection: 'row',
        backgroundColor: 'lightgrey',
        width: '100%',
        marginVertical: 5,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: globalStyle.smallRadius.borderRadius,
        justifyContent: 'space-between',
        alignItems: 'center',
        ...globalStyle.shadow,
    },
    item: {
        ...globalStyle.textColor,
        color: 'black',
    },
});
