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
export declare const initialState: UserState;
export declare const users: Users;
export declare const actionTriggers: ActionTriggers;
export declare const responseTexts: {
    onboardNewUser: string[];
    openMenu: string[];
    buyTokens: string[];
    beginAddressImport: string;
    beginPublicKeyImport: string;
    importWalletAddress: string[];
    importPublicKey: string[];
};
