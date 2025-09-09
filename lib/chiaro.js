"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChiaroClient = void 0;
const telegram_1 = require("telegram");
const sessions_1 = require("telegram/sessions");
const jsonc_1 = require("jsonc");
const events_1 = require("telegram/events");
const CallbackQuery_1 = require("telegram/events/CallbackQuery");
const input = require('input');
const utils_1 = require("./utils");
class ChiaroClient {
    constructor(options = {}) {
        this.eventPrint = async (event) => {
            const message = event.message;
            // Checks if it's a private message (from user or bot)
            if (event.isPrivate) {
                //action function takes in the message object and returns a message to send with the client
                const userId = message.senderId;
                const query = message.text;
                const responder = await (0, utils_1.determineAction)(query, userId) || { message: "unassigned" };
                const sender = await message.getSender();
                //const options = [[Button.inline("Start Daemon"), Button.inline("Stop Daemon")] , [ Button.inline("Open trade"), Button.inline("Close Trade")]]
                await this.messageHandler(responder, sender);
            }
        };
        this.callBackPrint = async (event) => {
            const query = event.query;
            const sender = query["peer"];
            const data = query.data.toString();
            //const response = `you called ${data}`
            const userId = query["peer"];
            const responder = await (0, utils_1.determineAction)(data, userId) || { message: "unassigned" };
            await this.messageHandler(responder, sender);
            //const options = [[Button.inline("(<-) Main menu"), Button.inline("(X) Close")] , [ Button.inline("Trade ID"), Button.inline("Enter Token Address")]]
        };
        this.apiId = parseInt(options.id) || null;
        this.apiHash = options.hash || null;
        this.stringSession = options.stringSession || null;
        this.botToken = options.token || null;
        this.phone = options.phone || null;
        this.phoneCodeHash = options.phoneCodeHash || null;
        this.password = options.password || null;
        this.client = null;
    }
    static _start(option) {
        const result = new this(option);
        return result;
    }
    toObject() {
        return {
            id: this.apiId,
            hash: this.apiHash,
            stringSession: this.stringSession,
            token: this.botToken,
            phone: this.phone,
            phoneCodeHash: this.phoneCodeHash,
            password: this.password,
        };
    }
    toJSON() {
        const _object = this.toObject();
        return jsonc_1.jsonc.stringify(_object, null, 2);
    }
    static fromObject(data) {
        const result = new this(data);
        return result;
    }
    static fromJSON(s) {
        return this.fromObject(jsonc_1.jsonc.parse(s));
    }
    async createClient() {
        const stringSession = this.stringSession ? this.stringSession : "";
        const apiId = this.apiId;
        const apiHash = this.apiHash;
        const client = new telegram_1.TelegramClient(new sessions_1.StringSession(stringSession), apiId, apiHash, {});
        this.client = client;
        console.log("Client created");
        console.log(this.client);
    }
    async botLogin({ token, id, hash, stringSession }) {
        this.botToken = token;
        if (this.apiId == null)
            this.apiId = parseInt(id);
        if (this.apiHash == null)
            this.apiHash = hash;
        if (this.stringSession == null && stringSession != null)
            this.stringSession = stringSession;
        await this.createClient();
        await this.client.start({
            botAuthToken: this.botToken,
        });
        this.client.addEventHandler(this.eventPrint, new events_1.NewMessage({}));
        this.client.addEventHandler(this.callBackPrint, new CallbackQuery_1.CallbackQuery({}));
        const session = this.client.session.save();
        this.stringSession = session;
    }
    async login({ id, hash, phone, stringSession }) {
        if (this.apiId == null)
            this.apiId = parseInt(id);
        if (this.apiHash == null)
            this.apiHash = hash;
        if (this.stringSession == null && stringSession != null)
            this.stringSession = stringSession;
        await this.createClient();
        await this.client.connect();
        await this.getCode({ phone });
        this.phone = phone;
        return "";
    }
    //move to cli.ts
    async promptLogin({ id, hash, phone, stringSession }) {
        await this.login({ id, hash, phone, stringSession });
        const code = await input.text('Code:');
        await this.verifyOtp({ code });
    }
    async getChannels({ username }) {
        await this.createClient();
        await this.client.connect();
        const result = await this.client.invoke(new telegram_1.Api.channels.GetChannels({
            id: [username],
        }));
        console.log(result);
        return result;
    }
    async getDialogs() {
        await this.createClient();
        await this.client.connect();
        const dialogs = await this.client.getDialogs();
        for (let i = 0; i < dialogs.length; i++) {
            console.log(dialogs[i].title);
            if (dialogs[i].title == "dee") {
                console.log(dialogs[i].message);
            }
        }
    }
    async getCode({ phone }) {
        const result = await this.client.invoke(new telegram_1.Api.auth.SendCode({
            phoneNumber: phone,
            apiHash: this.apiHash,
            apiId: this.apiId,
            settings: new telegram_1.Api.CodeSettings({
                allowFlashcall: true,
                currentNumber: true,
                allowAppHash: true,
                allowMissedCall: true,
            }),
        }));
        this.phoneCodeHash = result.phoneCodeHash;
        return result;
    }
    async verifyOtp({ code }) {
        await this.client.start({
            phoneNumber: this.phone,
            password: async () => await input.text('password?'),
            phoneCode: async () => { return code; },
            onError: (err) => { return err; },
        });
        await this.client.sendMessage("me", { message: "Hello!" });
        const session = this.client.session.save();
        this.stringSession = session;
        return "done";
    }
    async messageHandler(messageOptions, sender) {
        const _message = messageOptions["message"];
        if (messageOptions["replyMarkup"]) {
            const options = messageOptions["buttons"];
            const markup = this.client.buildReplyMarkup(options);
            await this.client.sendMessage(sender, {
                message: `${_message}`,
                buttons: markup
            });
        }
        else {
            this.client.sendMessage(sender, {
                message: _message
            });
        }
    }
}
exports.ChiaroClient = ChiaroClient;
//# sourceMappingURL=chiaro.js.map