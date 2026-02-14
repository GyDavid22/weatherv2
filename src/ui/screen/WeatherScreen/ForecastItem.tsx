import { Image, StyleSheet, Text, View } from "react-native";
import { globalStyle } from "../../../GlobalStyles";
import { formatTime } from "../../../feature/helper";

interface IForecastItem {
    data: {
        dt: number,
        main: {
            temp: number,
        },
        weather: {
            icon: string,
        }[],
        pop: number,
    },
    lastOne?: boolean,
}

export default function ForecastItem({data, lastOne}: IForecastItem) {
    const parsedDate = new Date(data.dt * 1000);
    return (
        <View style={{ ...styles.mainContainer, ...(lastOne ? {borderRightWidth: 1} : {}) }}>
            <Image source={{ uri: `https://openweathermap.org/img/wn/${data.weather[0].icon}.png` }} style={{ width: 50, height: 50 }}></Image>
            <Text style={styles.temperature}>{`${Math.round(data.main.temp)} °C`}</Text>
            <Text style={styles.date}>{`${parsedDate.getMonth() + 1}/${parsedDate.getDate()}`}</Text>
            <Text style={styles.time}>{formatTime(parsedDate)}</Text>
            <Text style={styles.probability}>{`💧${Math.round(data.pop * 100)}%`}</Text>
        </View>
    );
}

export const styles = StyleSheet.create({
    mainContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderColor: 'lightgrey',
        borderLeftWidth: 1,
    },
    temperature: {
        ...globalStyle.textColor,
        fontSize: 18,
        marginTop: 5,
    },
    date: {
        ...globalStyle.textColor,
        fontSize: 15,
    },
    time: {
        ...globalStyle.textColor,
        fontSize: 15,
    },
    probability: {
        ...globalStyle.textColor,
        fontSize: 12,
    },
});
