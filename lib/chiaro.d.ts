import { NewMessageEvent } from "telegram/events";
import { CallbackQueryEvent } from "telegram/events/CallbackQuery";
export declare class ChiaroClient {
    private apiId;
    private apiHash;
    private stringSession;
    private client;
    private botToken;
    private phone;
    private password;
    private phoneCodeHash;
    constructor(options?: any);
    static _start(option: any): ChiaroClient;
    toObject(): {
        id: number;
        hash: string;
        stringSession: any;
        token: string;
        phone: string;
        phoneCodeHash: string;
        password: string;
    };
    toJSON(): string;
    static fromObject(data: any): ChiaroClient;
    static fromJSON(s: any): ChiaroClient;
    createClient(): Promise<void>;
    botLogin({ token, id, hash, stringSession }: {
        token: string;
        id: string;
        hash: string;
        stringSession?: any;
    }): Promise<void>;
    login({ id, hash, phone, stringSession }: {
        id: string;
        hash: string;
        phone: string;
        stringSession?: any;
    }): Promise<string>;
    promptLogin({ id, hash, phone, stringSession }: {
        id: string;
        hash: string;
        phone: string;
        stringSession?: any;
    }): Promise<void>;
    getChannels({ username }: {
        username: string;
    }): Promise<any>;
    getDialogs(): Promise<void>;
    getCode({ phone }: {
        phone: any;
    }): Promise<any>;
    verifyOtp({ code }: {
        code: string;
    }): Promise<string>;
    eventPrint: (event: NewMessageEvent) => Promise<void>;
    callBackPrint: (event: CallbackQueryEvent) => Promise<void>;
    messageHandler(messageOptions: any, sender: any): Promise<void>;
}
