"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.determineAction = exports.persistState = exports.loadState = void 0;
const mkdirp_1 = require("mkdirp");
const path_1 = __importDefault(require("path"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const constants_1 = require("../constants");
const actions_1 = require("../actions");
async function loadState() {
    await (0, mkdirp_1.mkdirp)(path_1.default.join(process.env.HOME, ".chiaro"));
    try {
        return JSON.parse(await fs_extra_1.default.readFile(path_1.default.join(process.env.HOME, ".chiaro", "state.json"), "utf8"));
    }
    catch (e) {
        return constants_1.users;
    }
}
exports.loadState = loadState;
;
async function persistState(state) {
    await (0, mkdirp_1.mkdirp)(path_1.default.join(process.env.HOME, ".chiaro"));
    await fs_extra_1.default.writeFile(path_1.default.join(process.env.HOME, ".chiaro", "state.json"), JSON.stringify(state, null, 2));
}
exports.persistState = persistState;
;
async function determineAction(message, userId) {
    const lowercaseMessage = message.toLowerCase();
    let response;
    switch (true) {
        case constants_1.actionTriggers.onboardNewUser.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.onboardNewUser)(userId);
            break;
        case constants_1.actionTriggers.beginAddressImport.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.beginAddressImport)(userId);
            break;
        case constants_1.actionTriggers.beginPublicKeyImport.some((trigger) => lowercaseMessage.includes(trigger)):
            (0, actions_1.beginPublicKeyImport)(userId);
            break;
        case constants_1.actionTriggers.openMenu.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.openMenu)(userId);
            break;
        case constants_1.actionTriggers.buyTokens.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.buyTokens)(userId);
            break;
        case constants_1.actionTriggers.importWalletAddress.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.importWalletAddress)(userId);
            break;
        case constants_1.actionTriggers.importPublicKey.some((trigger) => lowercaseMessage.includes(trigger)):
            response = (0, actions_1.importPublicKey)(userId);
            break;
        default:
            // Handle unknown action or provide a default action
            break;
    }
    return response;
}
exports.determineAction = determineAction;
;
//# sourceMappingURL=index.js.map