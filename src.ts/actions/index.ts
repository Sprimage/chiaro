import { responseTexts } from "../constants";
import StateManager from "../state";
import {Button} from "telegram/tl/custom/button";

const state = new StateManager();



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
  true
  if (validator) {
    await state.set(importType, false, senderId);
    await state.set(importType.replace("importing", "imported"), true, senderId);
    return responseTexts[importType][0];
  } else {
    return responseTexts[importType][1];
  }
}

export async function onboardNewUser(senderId) {
  const newUser = state.get("newChat", senderId);
  if (newUser) {
    await state.set("newChat", false, senderId);
    return {message: responseTexts.onboardNewUser[0]};
  } else {
    return {message: responseTexts.onboardNewUser[1]};
  }
}

export async function openMenu (peer){
  return {
    message: responseTexts.openMenu[0],
    replyMarkup: true,
    buttons: [[Button.inline("Start Daemon"), Button.inline("Stop Daemon")] , [Button.inline("Horizontal")], [ Button.inline("Open trade"), Button.inline("Close Trade")]]
  };
}

export async function buyTokens (peer){
  console.log("here")
  return {
    message: responseTexts.buyTokens[0],
    replyMarkup: true,
    buttons: [[Button.inline("(<-) Main menu"), Button.inline("(X) Close")] , [ Button.inline("Trade ID"), Button.inline("Enter Token Address")]]
  };
}

export async function beginAddressImport(senderId) {
  return await beginImport("importingWalletAddress", "importingPublicKey", senderId, responseTexts.beginAddressImport);
}

export async function beginPublicKeyImport(senderId) {
  return await beginImport("importingPublicKey", "importingWalletAddress", senderId, responseTexts.beginPublicKeyImport);
}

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

export async function importWalletAddress(senderId) {
  return await importHandler("importingWalletAddress", senderId);
}

export async function importPublicKey(senderId) {
  return await importHandler("importingPublicKey", senderId);
}

