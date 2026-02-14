import { useState } from "react";
import { StyleSheet, TextInput, View, Text, FlatList, Pressable } from "react-native";
import { globalStyle } from "../../../GlobalStyles";
import { ILocationResponse, searchLocation } from "../../../feature/network";
import { formatDisplayName } from "../../../feature/helper";

interface ISearchScreen {
    onSelect: (item: ILocationResponse) => void,
};

export default function SearchScreen({onSelect}: ISearchScreen) {
    const [search, setSearch] = useState('');
    const [timeout, setTimeoutValue] = useState<NodeJS.Timeout | undefined>();
    const [results, setResults] = useState<ILocationResponse[]>([]);
    const inputChange = (searchPhrase: string) => {
        setSearch(searchPhrase);
        if (timeout) {
            clearTimeout(timeout);
        }
        if (searchPhrase !== '') {
            setTimeoutValue(setTimeout(async () => {
                setResults(await searchLocation(searchPhrase));
            }, 500));
        } else {
            setResults([]);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <TextInput style={{ ...styles.cards, ...styles.searchInput }} value={search} onChangeText={(t) => inputChange(t)} autoFocus={true}></TextInput>
            { results.length ?
                <View style={{ ...styles.cards, marginTop: 15, flexShrink: 1 }}>
                    <FlatList data={results} renderItem={(d) =>
                        <Pressable style={styles.result} android_ripple={globalStyle.androidRipple} onPress={() => { onSelect(d.item) }}>
                            <Text style={{ ...globalStyle.textColor, color: 'black' }}>{formatDisplayName(d.item.name, d.item.country, d.item.state)}</Text>
                        </Pressable>
                    }>
                    </FlatList>
                </View>
                :
                <Text style={{ ...globalStyle.textColor, ...styles.noResults }}>There are no results.</Text>
            }
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        width: '100%',
    },
    cards: {
        backgroundColor: 'white',
        borderRadius: globalStyle.smallRadius.borderRadius,
        paddingVertical: 10,
        fontSize: globalStyle.textColor.fontSize,
    },
    searchInput: {
        paddingHorizontal: 15,
    },
    result: {
        paddingVertical: 15,
        paddingHorizontal: 10,
    },
    noResults: {
        alignSelf: 'center',
        marginTop: 20,
    },
});
