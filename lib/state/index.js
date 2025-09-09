"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const constants_1 = require("../constants");
const utils_1 = require("../utils");
class StateManager {
    constructor() {
        this.get = (key, userId) => {
            const userSchema = this.state[userId];
            if (userSchema) {
                return this.state[userId][key];
            }
            else {
                this.state[userId] = constants_1.initialState;
                return this.state[userId][key];
            }
        };
        this.state = constants_1.users;
    }
    async set(key, value, userId) {
        const userSchema = this.state[userId];
        if (userSchema) {
            this.state[userId] = {
                ...userSchema,
                [key]: value,
            };
        }
        else {
            this.state[userId] = {
                ...constants_1.initialState,
                [key]: value,
            };
        }
        await (0, utils_1.persistState)(this.state);
    }
}
exports.default = StateManager;
//# sourceMappingURL=index.js.map