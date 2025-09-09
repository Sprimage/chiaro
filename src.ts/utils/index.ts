import { mkdirp } from "mkdirp";
import path from "path";
import fs from "fs-extra";
import { users, actionTriggers } from "../constants";
import {
  onboardNewUser,
  beginAddressImport,
  beginPublicKeyImport,
  importPublicKey,
  importWalletAddress,
  openMenu,
  buyTokens
} from "../actions";

export async function loadState () {
  await mkdirp(path.join(process.env.HOME, ".chiaro"));
  try {
    return JSON.parse(
      await fs.readFile(
        path.join(process.env.HOME, ".chiaro", "state.json"),
        "utf8"
      )
    );
  } catch (e) {
    return users;
  }
};

export async function persistState (state) {
  await mkdirp(path.join(process.env.HOME, ".chiaro"));
  await fs.writeFile(
    path.join(process.env.HOME, ".chiaro", "state.json"),
    JSON.stringify(state, null, 2)
  );
};

export async function determineAction  (message, userId)  {
  const lowercaseMessage = message.toLowerCase();
  let response;
  switch (true) {
    case actionTriggers.onboardNewUser.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = onboardNewUser(userId);
      break;
    case actionTriggers.beginAddressImport.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = beginAddressImport(userId);
      break;
    case actionTriggers.beginPublicKeyImport.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      beginPublicKeyImport(userId);
      break;
    case actionTriggers.openMenu.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = openMenu(userId);
      break;
    case actionTriggers.buyTokens.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = buyTokens(userId);
      break;
    case actionTriggers.importWalletAddress.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = importWalletAddress(userId);
      break;
    case actionTriggers.importPublicKey.some((trigger) =>
      lowercaseMessage.includes(trigger)
    ):
      response = importPublicKey(userId);
      break;
    default:
      // Handle unknown action or provide a default action
      break;
  }
  return response;
};
