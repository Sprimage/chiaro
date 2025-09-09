import { UserState, Users } from "../constants";
declare class StateManager {
    state: Users;
    constructor();
    set<T extends keyof UserState>(key: T, value: any, userId: string): Promise<void>;
    get: <T extends keyof UserState>(key: T, userId: string) => UserState[T];
}
export default StateManager;
