import { ChiaroClient } from "./chiaro";
export declare function callAPI(command: any, data: any): Promise<any>;
export declare function saveSession(chiaro: any, json?: boolean): Promise<any>;
export declare function initSession(): Promise<void>;
export declare function loadFiles(data: any): Promise<any>;
export declare function loadSession(): Promise<ChiaroClient>;
export declare function runCLI(): Promise<any>;
