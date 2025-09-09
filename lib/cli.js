"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCLI = exports.loadSession = exports.loadFiles = exports.initSession = exports.saveSession = exports.callAPI = void 0;
const yargs_1 = __importDefault(require("yargs"));
const change_case_1 = require("change-case");
const chiaro_1 = require("./chiaro");
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const mkdirp_1 = require("mkdirp");
async function callAPI(command, data) {
    const chiaro = await loadSession();
    const camelCommand = (0, change_case_1.camelCase)(command);
    const json = data.j || data.json;
    delete data.j;
    delete data.json;
    if (!chiaro[camelCommand])
        throw Error("command not found: " + command);
    const result = await chiaro[camelCommand](data);
    if (json)
        console.log(JSON.stringify(result, null, 2));
    await saveSession(chiaro, json);
    return result;
}
exports.callAPI = callAPI;
async function saveSession(chiaro, json = false) {
    const filename = "session.json";
    const payload = chiaro.toJSON();
    await (0, mkdirp_1.mkdirp)(path_1.default.join(process.env.HOME, ".chiaro"));
    await fs_extra_1.default.writeFile(path_1.default.join(process.env.HOME, ".chiaro", filename), payload);
    if (!json)
        console.log("saved to ~/" + path_1.default.join(".chiaro", filename));
    return chiaro;
}
exports.saveSession = saveSession;
async function initSession() {
    let chiaro = chiaro_1.ChiaroClient._start({});
    await saveSession(chiaro);
}
exports.initSession = initSession;
async function loadFiles(data) {
    const fields = [];
    for (let [k, v] of Object.entries(data)) {
        const parts = /(^.*)FromFile$/.exec(k);
        if (parts) {
            const key = parts[1];
            fields.push([key, await fs_extra_1.default.readFile(v)]);
        }
        else {
            fields.push([k, v]);
        }
    }
    return fields.reduce((r, [k, v]) => {
        r[k] = v;
        return r;
    }, {});
}
exports.loadFiles = loadFiles;
async function loadSession() {
    const exist = await fs_extra_1.default.existsSync(path_1.default.join(process.env.HOME, ".chiaro", "session.json"));
    if (!exist) {
        await initSession();
    }
    ;
    const load = JSON.stringify(require(path_1.default.join(process.env.HOME, ".chiaro", "session.json")));
    const chiaro = chiaro_1.ChiaroClient.fromJSON(load);
    return chiaro;
}
exports.loadSession = loadSession;
async function runCLI() {
    const [command] = yargs_1.default.argv._;
    const options = Object.assign({}, yargs_1.default.argv);
    delete options._;
    const data = await loadFiles(Object.entries(options).reduce((r, [k, v]) => {
        r[(0, change_case_1.camelCase)(k)] = String(v);
        return r;
    }, {}));
    switch (command) {
        case "init":
            return await initSession();
            break;
        default:
            return await callAPI(yargs_1.default.argv._[0], data);
            break;
    }
}
exports.runCLI = runCLI;
//# sourceMappingURL=cli.js.map