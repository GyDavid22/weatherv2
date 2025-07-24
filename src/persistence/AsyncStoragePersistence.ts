import AsyncStorage from "@react-native-async-storage/async-storage";
import { ILocationResponse } from "../feature/network";
import { IAbstractStorage, ILocationItem } from "./IAbstractStorage";

enum Keys {
    IdSeq = 'ID_SEQ',
    StoredLocations = 'STORED_LOCATIONS',
    LastOpened = 'LAST_OPENED',
};

export class AsyncStoragePersistence implements IAbstractStorage {
    private static instance?: AsyncStoragePersistence;

    public static getInstance() {
        if (!AsyncStoragePersistence.instance) {
            AsyncStoragePersistence.instance = new AsyncStoragePersistence();
        }
        return AsyncStoragePersistence.instance;
    }

    private constructor() { }

    public async save(item: ILocationResponse) {
        const storedId = Number.parseInt(await AsyncStorage.getItem(Keys.IdSeq) ?? '');
        let id: number;
        if (Number.isNaN(storedId)) {
            id = 0;
        } else {
            id = storedId + 1;
        }
        const newItem: ILocationItem = { ...item, id };
        await AsyncStorage.setItem(Keys.StoredLocations, JSON.stringify([ ...(await this.getAll()), newItem ]));
        await AsyncStorage.setItem(Keys.IdSeq, JSON.stringify(id));
        return newItem;
    }

    public async getAll() {
        const storedEntriesRaw = await AsyncStorage.getItem(Keys.StoredLocations);
        if (!storedEntriesRaw) {
            AsyncStorage.setItem(Keys.StoredLocations, JSON.stringify([]));
            return [];
        }
        const storedEntries = JSON.parse(storedEntriesRaw) as ILocationItem[];
        return [ ...storedEntries ];
    }
    
    public async delete(id: number) {
        const entries = await this.getAll();
        await AsyncStorage.setItem(Keys.StoredLocations, JSON.stringify([ ...entries.filter(i => i.id !== id) ]));
    }

    public async setLast(id?: number) {
        if (id) {
            await AsyncStorage.setItem(Keys.LastOpened, JSON.stringify(id));
        } else {
            await AsyncStorage.removeItem(Keys.LastOpened);
        }
    }

    public async getLast() {
        const resultRaw = await AsyncStorage.getItem(Keys.LastOpened);
        if (!resultRaw) {
            return undefined;
        }
        const result = Number.parseInt(JSON.parse(resultRaw));
        return (await this.getAll()).find(i => i.id === result);
    }
}