import { StyleSheet, View, Text, Image, FlatList, Alert } from "react-native";
import { globalStyle } from "../../../GlobalStyles";
import ForecastItem from "./ForecastItem";
import FloatingActionButton from "../../common/FloatingActionButton";
import { ILocationItem } from "../../../persistence/IAbstractStorage";
import { useEffect, useState } from "react";
import { fetchCurrentWeather, fetchForecast, ICurrentLocationResponse, IForecastResponse } from "../../../feature/network";
import { formatTime, upperCaseFirstLetter } from "../../../feature/helper";

interface IWeatherScreen {
    item: ILocationItem,
    onFab: () => void,
};

export default function WeatherScreen({item, onFab}: IWeatherScreen) {
    const [currentWeather, setCurrentWeather] = useState<ICurrentLocationResponse>();
    const [forecastData, setForecastData] = useState<IForecastResponse>();
    const [sunrise, setSunrise] = useState('');
    const [sunset, setSunset] = useState('');

    useEffect(() => {
        (async () => {
            const currentWeather = await fetchCurrentWeather(item);
            setCurrentWeather(currentWeather);
            setSunrise(formatTime(new Date(currentWeather.sys.sunrise * 1000)));
            setSunset(formatTime(new Date(currentWeather.sys.sunset * 1000)));
            const forecast = await fetchForecast(item);
            setForecastData(forecast);
        })();
    }, []);

    return (
        <>
            <View style={styles.contentArea}>
                <Image source={{ uri: `https://openweathermap.org/img/wn/${currentWeather?.weather[0].icon}@2x.png` }} style={{ width: 100, height: 100 }}></Image>
                <Text style={styles.cityName}>{item.name}</Text>
                <Text style={styles.region}>{item.country}</Text>
                <Text style={styles.description}>{upperCaseFirstLetter(currentWeather?.weather[0].description)}</Text>
                <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                    <Text style={styles.degreesNum}>{currentWeather ? Math.round(currentWeather?.main.temp) : ''}</Text>
                    <Text style={styles.degreesUnit}> °C</Text>
                </View>
                <Text style={styles.sunsetSunrise}>☀️🔼 {sunrise} | ☀️🔽 {sunset}</Text>
                <FlatList style={{flexGrow: 0, marginTop: 15}} horizontal={true} data={forecastData?.list} renderItem={(d) => <ForecastItem data={d.item} lastOne={forecastData ? d.index === forecastData.list.length - 1 : false}></ForecastItem>}></FlatList>
            </View>
            <FloatingActionButton iconName="list" onPress={onFab}></FloatingActionButton>
        </>
    )
}

const styles = StyleSheet.create({
    contentArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cityName: {
        ...globalStyle.textColor,
        fontSize: 40,
        marginBottom: 10,
    },
    region: {
        ...globalStyle.textColor,
        fontSize: 20,
        fontWeight: 200,
        marginBottom: 5,
    },
    description: {
        ...globalStyle.textColor,
        fontWeight: 400,
        marginBottom: 5,
    },
    degreesNum: {
        ...globalStyle.textColor,
        fontWeight: 800,
    },
    degreesUnit: {
        ...globalStyle.textColor,
        fontWeight: 200,
    },
    sunsetSunrise: {
        ...globalStyle.textColor,
    }
});
