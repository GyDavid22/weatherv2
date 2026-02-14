import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, View } from 'react-native';
import WeatherScreen from './ui/screen/WeatherScreen/WeatherScreen';
import SearchScreen from './ui/screen/SearchScreen/SearchScreen';
import { globalStyle } from './GlobalStyles';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SCREENS } from './Navigation';
import MainScreen from './ui/screen/MainScreen/MainScreen';
import { useEffect, useState } from 'react';
import { ILocationItem } from './persistence/IAbstractStorage';
import { ILocationResponse } from './feature/network';
import { AsyncStoragePersistence } from './persistence/AsyncStoragePersistence';

// const RootStack = createNativeStackNavigator({
//   initialRouteName: SCREENS.MAIN_SCREEN,
//   screenOptions: {
//     headerShown: false,
//     contentStyle: {
//       backgroundColor: 'transparent',
//       overflow: 'visible',
//       width: '100%',
//       height: '100%',
//     },
//   },
//   screens: {
//     [SCREENS.MAIN_SCREEN]: MainScreen,
//     [SCREENS.SEARCH_SCREEN]: SearchScreen,
//     [SCREENS.WEATHER_SCREEN]: WeatherScreen,
//   },
// });
// const Navigation = createStaticNavigation(RootStack);

const STORAGE = AsyncStoragePersistence.getInstance();

export default function App() {
  const [activeScreen, setActiveScreen] = useState(SCREENS.MAIN_SCREEN);
  const [lastSelectedItem, setLastSelectedItem] = useState<ILocationItem | undefined>();
  const [locations, setLocations] = useState<ILocationItem[]>([]);

  useEffect(() => {
    (async () => {
      setLocations(await STORAGE.getAll());
      const res = await STORAGE.getLast();
      if (res) {
        setLastSelectedItem(res);
        setActiveScreen(SCREENS.WEATHER_SCREEN);
      }
    })();
  }, []);

  const showAlert = (id: number) => {
    Alert.alert(
      'You are about to delete this location.',
      'Are you sure?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            deleteHandler(id);
          },
        },
      ],
      {
        cancelable: true,
      },
    );
  };

  const addHandler = async (item: ILocationResponse) => {
    const saved = await STORAGE.save(item);
    setLocations(await STORAGE.getAll());
    await STORAGE.setLast(saved.id);
    setLastSelectedItem(saved);
    setActiveScreen(SCREENS.WEATHER_SCREEN);
  };
  const deleteHandler = async (id: number) => {
    await STORAGE.delete(id);
    setLocations(await STORAGE.getAll());
  };
  const selectHandler = async (item: ILocationItem) => {
    await STORAGE.setLast(item.id);
    setLastSelectedItem(item);
    setActiveScreen(SCREENS.WEATHER_SCREEN);
  };
  const searchFabHandler = async () => {
    setActiveScreen(SCREENS.MAIN_SCREEN);
    await STORAGE.setLast(undefined);
    setLastSelectedItem(undefined);
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          { activeScreen === SCREENS.MAIN_SCREEN ?
              <MainScreen items={locations} onAdd={() => { setActiveScreen(SCREENS.SEARCH_SCREEN) }} onSelect={selectHandler} onDelete={(id: number) => { showAlert(id); }}></MainScreen>
            : activeScreen === SCREENS.SEARCH_SCREEN ?
              <SearchScreen onSelect={addHandler}></SearchScreen>
            : activeScreen === SCREENS.WEATHER_SCREEN ?
              <WeatherScreen item={lastSelectedItem!} onFab={searchFabHandler}></WeatherScreen>
            : <></> }
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333',
  },
  card: {
    backgroundColor: 'gray',
    flex: 1,
    borderRadius: globalStyle.bigRadius.borderRadius,
    padding: 20,
    margin: 10,
    alignItems: 'center',
    ...globalStyle.shadow,
  },
});
