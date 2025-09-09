export interface UserState {
  newChat: boolean;
  importingWalletAddress: boolean;
  importingPublicKey: boolean;
  walletAddressImported: boolean;
  publicKeyImported: boolean;
  walletAddress: string | null;
  publicKey: string | null;
  notificationSubscribed: boolean;
  notifications: Array<string>;
}

export interface ActionTriggers {
  [functionName: string]: string[];
}

export interface Users {
  [userId: string]: UserState;
}

export const initialState: UserState = {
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

export const users: Users = { "001": initialState };

export const actionTriggers: ActionTriggers = {
  onboardNewUser: ["start", "hello", "hi", "yo", "hey"],
  buyTokens: ["open trade"],
  openMenu: ["/menu"],
  beginAddressImport: ["import address"],
  beginPublicKeyImport: ["import publicKey"],
  importWalletAddress: ["b"],
  importPublicKey: ["x"],
};



export const responseTexts = {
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
