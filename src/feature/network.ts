import { ILocationItem } from "../persistence/IAbstractStorage";

const API_KEY = 'b4742d4d4285908bf64cee6143138cd4';

export interface ILocationResponse {
    name: string,
    lat: number,
    lon: number,
    country: string,
    state?: string,
};

export const searchLocation = async (name: string) => {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${name},,&limit=5&appid=${API_KEY}`;
    const res = await (await fetch(url, {
        method: 'GET',
    })).json() as ILocationResponse[];
    return res;
};

export interface ICurrentLocationResponse {
    weather: {
        description: string,
        icon: string,
    }[],
    main: {
        temp: number,
    },
    sys: {
        sunrise: number,
        sunset: number,
   },
};

export const fetchCurrentWeather = async (item: ILocationItem) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${item.lat}&lon=${item.lon}&appid=${API_KEY}&units=metric`;
    const res = await (await fetch(url, {
        method: 'GET',
    })).json() as ICurrentLocationResponse;
    return res;
};

export interface IForecastResponse {
    list: {
        dt: number,
        main: {
            temp: number,
        },
        weather: {
            icon: string,
        }[],
        pop: number,
    }[],
};

export const fetchForecast = async (item: ILocationItem) => {
    const url = `https://api.openweathermap.org/data/2.5/forecast/?lat=${item.lat}&lon=${item.lon}&appid=${API_KEY}&units=metric`;
    const res = await (await fetch(url, {
        method: 'GET',
    })).json() as IForecastResponse;
    return res;
};
