import { ILocationResponse } from "../feature/network";

export interface ILocationItem extends ILocationResponse {
    id: number,
};

export interface IAbstractStorage {
    save: (item: ILocationResponse) => Promise<ILocationItem>,
    /**
     * 
     * @returns Shallow copy, so it can be used as a state for components
     */
    getAll: () => Promise<ILocationItem[]>,
    delete: (id: number) => Promise<void>,
    setLast: (id?: number) => Promise<void>,
    getLast: () => Promise<ILocationItem | undefined>,
};
