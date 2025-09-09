import { UserState, Users, initialState, users } from "../constants";
import { loadState, persistState } from "../utils";

class StateManager {
  public state: Users;

  constructor() {
    this.state = users 
  }

  async set<T extends keyof UserState>(key: T, value: any, userId: string) {
    const userSchema = this.state[userId];
    if (userSchema) {
      this.state[userId] = {
        ...userSchema,
        [key]: value,
      };
    } else {
      this.state[userId] = {
        ...initialState,
        [key]: value,
      };
    }

    await persistState(this.state);
  }



  public get = <T extends keyof UserState>(key: T, userId: string) => {
    const userSchema = this.state[userId];
    if (userSchema) {
      return this.state[userId][key];
    } else { 
        this.state[userId] = initialState
      return this.state[userId][key];
    }
  };

}


export default StateManager;
