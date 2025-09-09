"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseTexts = exports.actionTriggers = exports.users = exports.initialState = void 0;
exports.initialState = {
    newChat: true,
    importingWalletAddress: false,
    importingPublicKey: false,
    walletAddressImported: false,
    publicKeyImported: false,
    walletAddress: null,
    publicKey: null,
    notificationSubscribed: false,
    notifications: [],
};
exports.users = { "001": exports.initialState };
exports.actionTriggers = {
    onboardNewUser: ["start", "hello", "hi", "yo", "hey"],
    buyTokens: ["open trade"],
    openMenu: ["/menu"],
    beginAddressImport: ["import address"],
    beginPublicKeyImport: ["import publicKey"],
    importWalletAddress: ["b"],
    importPublicKey: ["x"],
};
exports.responseTexts = {
    onboardNewUser: [
        `Welcome to Pintbot! 🎉\n\nWe allow you do a ton of stuff directly from a chat interface. `,
        "Hi there! 👋 I'm here to help you manage pintbot.",
    ],
    openMenu: [`🎉 Pintbot ⬩ Elite P2P DEX ⬩ Website 🎉
  
  Swap on pintswap, plus a couple other stuff.
  
  ═══ Your Wallets ═══
  ▰ Wallet
  Balance: 
  0.0 ETH
   ⬩ 
  $0
  Transactions: 
  0
  Address: 0x7E29360ceE1E5E1Aa3452084FbbaeeAd9e4975dF
 `],
    buyTokens: [`
  🛠 Buy Tokens | Tutorial - Set your buy settings using the menu below, then enter the token address to buy. Using high slippage may result in frontrun or sandwich attacks. To be protected from MEV attacks, use private transactions.
    -Buy Amount: the amt of ETH to spend 
  `],
    beginAddressImport: `🔑 Please enter your wallet address. Don't worry; we keep your information secure.`,
    beginPublicKeyImport: `🔑 Please enter your public key. Rest assured, your data is safe with us. `,
    importWalletAddress: [
        "Great! ✅ You will now receive notifications on every new transaction to your address. Happy monitoring!",
        "❌ Invalid wallet address. No worries; mistakes happen! Please try again.",
    ],
    importPublicKey: [
        "Great! ✅ You will now receive notifications on every new transaction related to your public key. Stay tuned!",
        "❌ Invalid public key. Try again, and if you need help, don't hesitate to type /help.",
    ],
};
//# sourceMappingURL=index.js.map