import { FlatList, Text, View } from "react-native";
import FloatingActionButton from "../../common/FloatingActionButton";
import { globalStyle } from "../../../GlobalStyles";
import MainMenuCityItem from "./MainMenuCityItem";
import { ILocationItem } from "../../../persistence/IAbstractStorage";

interface IMainScreen {
    items: ILocationItem[],
    onAdd: () => void,
    onSelect: (item: ILocationItem) => void,
    onDelete: (id: number) => void,
};

export default function MainScreen({items, onAdd, onSelect, onDelete}: IMainScreen) {
    return (
        <>
            {
                items.length ?
                    <FlatList style={{ width: '100%', borderRadius: globalStyle.smallRadius.borderRadius }} showsVerticalScrollIndicator={false} 
                        data={items}
                        renderItem={(d) => <MainMenuCityItem item={d.item} onSelect={onSelect} onDelete={() => { onDelete(d.item.id); }} lastOne={d.index === items.length - 1}></MainMenuCityItem>}>
                    </FlatList>
                :
                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <Text style={{ ...globalStyle.textColor, textAlign: 'center' }}>
                            There are no added locations. Add your first one with the + button below!
                        </Text>
                    </View>
            }
            <FloatingActionButton iconName="add" onPress={onAdd}></FloatingActionButton>
        </>
    );
}