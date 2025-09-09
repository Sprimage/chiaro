export declare function onboardNewUser(senderId: any): Promise<{
    message: string;
}>;
export declare function openMenu(peer: any): Promise<{
    message: string;
    replyMarkup: boolean;
    buttons: import("telegram").Api.KeyboardButtonCallback[][];
}>;
export declare function buyTokens(peer: any): Promise<{
    message: string;
    replyMarkup: boolean;
    buttons: import("telegram").Api.KeyboardButtonCallback[][];
}>;
export declare function beginAddressImport(senderId: any): Promise<any>;
export declare function beginPublicKeyImport(senderId: any): Promise<any>;
export declare function importWalletAddress(senderId: any): Promise<any>;
export declare function importPublicKey(senderId: any): Promise<any>;
