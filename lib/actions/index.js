"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importPublicKey = exports.importWalletAddress = exports.beginPublicKeyImport = exports.beginAddressImport = exports.buyTokens = exports.openMenu = exports.onboardNewUser = void 0;
const constants_1 = require("../constants");
const state_1 = __importDefault(require("../state"));
const button_1 = require("telegram/tl/custom/button");
const state = new state_1.default();
// Utility function to handle the common logic of importing addresses or public keys
async function importHandler(importType, senderId) {
    const importing = state.get(importType, senderId);
    if (importing !== true) {
        // If not already importing, begin the appropriate import process
        return importType === "importingWalletAddress" ? await beginAddressImport(senderId) : await beginPublicKeyImport(senderId);
    }
    // Assume a fictional validation library based on the importType
    const validator = importType === "importingWalletAddress" ?
        //walletLib.validateAddress() 
        true
        :
            //walletLib.validatePublicKey();
            true;
    if (validator) {
        await state.set(importType, false, senderId);
        await state.set(importType.replace("importing", "imported"), true, senderId);
        return constants_1.responseTexts[importType][0];
    }
    else {
        return constants_1.responseTexts[importType][1];
    }
}
async function onboardNewUser(senderId) {
    const newUser = state.get("newChat", senderId);
    if (newUser) {
        await state.set("newChat", false, senderId);
        return { message: constants_1.responseTexts.onboardNewUser[0] };
    }
    else {
        return { message: constants_1.responseTexts.onboardNewUser[1] };
    }
}
exports.onboardNewUser = onboardNewUser;
async function openMenu(peer) {
    return {
        message: constants_1.responseTexts.openMenu[0],
        replyMarkup: true,
        buttons: [[button_1.Button.inline("Start Daemon"), button_1.Button.inline("Stop Daemon")], [button_1.Button.inline("Horizontal")], [button_1.Button.inline("Open trade"), button_1.Button.inline("Close Trade")]]
    };
}
exports.openMenu = openMenu;
async function buyTokens(peer) {
    console.log("here");
    return {
        message: constants_1.responseTexts.buyTokens[0],
        replyMarkup: true,
        buttons: [[button_1.Button.inline("(<-) Main menu"), button_1.Button.inline("(X) Close")], [button_1.Button.inline("Trade ID"), button_1.Button.inline("Enter Token Address")]]
    };
}
exports.buyTokens = buyTokens;
async function beginAddressImport(senderId) {
    return await beginImport("importingWalletAddress", "importingPublicKey", senderId, constants_1.responseTexts.beginAddressImport);
}
exports.beginAddressImport = beginAddressImport;
async function beginPublicKeyImport(senderId) {
    return await beginImport("importingPublicKey", "importingWalletAddress", senderId, constants_1.responseTexts.beginPublicKeyImport);
}
exports.beginPublicKeyImport = beginPublicKeyImport;
// Utility function to handle the beginning of imports
async function beginImport(currentImport, otherImport, senderId, responseText) {
    const addrsImporting = state.get(currentImport, senderId);
    const pkImporting = state.get(otherImport, senderId);
    if (!addrsImporting && !pkImporting) {
        await state.set(currentImport, true, senderId);
        return responseText;
    }
    return responseText; // Repeating this line as it's common in all cases.
}
async function importWalletAddress(senderId) {
    return await importHandler("importingWalletAddress", senderId);
}
exports.importWalletAddress = importWalletAddress;
async function importPublicKey(senderId) {
    return await importHandler("importingPublicKey", senderId);
}
exports.importPublicKey = importPublicKey;
//# sourceMappingURL=index.js.map