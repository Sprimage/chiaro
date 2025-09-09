import yargs from "yargs";
import { camelCase } from "change-case";
import { ChiaroClient } from "./chiaro";
import fs from "fs-extra";
import path from "path";
import { mkdirp } from "mkdirp";



export async function callAPI(command, data) {
  const chiaro = await loadSession();
  const camelCommand = camelCase(command);
  const json = data.j || data.json;
  delete data.j;
  delete data.json;
  if (!chiaro[camelCommand]) throw Error("command not found: " + command);
  const result = await chiaro[camelCommand](data);
  if (json) console.log(JSON.stringify(result, null, 2));
  await saveSession(chiaro, json);
  return result;
}

export async function saveSession(chiaro, json = false) {
  const filename = "session.json";
  const payload = chiaro.toJSON();
  await mkdirp(path.join(process.env.HOME, ".chiaro"));
  await fs.writeFile(
    path.join(process.env.HOME, ".chiaro", filename),
    payload
  );
  if (!json) console.log("saved to ~/" + path.join(".chiaro", filename));
  return chiaro;
}

export async function initSession() {
  let chiaro = ChiaroClient._start({});
  await saveSession(chiaro);
}

export async function loadFiles(data: any) {
  const fields = [];
  for (let [k, v] of Object.entries(data)) {
    const parts = /(^.*)FromFile$/.exec(k);
    if (parts) {
      const key = parts[1];
      fields.push([key, await fs.readFile(v)]);
    } else {
      fields.push([k, v]);
    }
  }
  return fields.reduce((r, [k, v]) => {
    r[k] = v;
    return r;
  }, {});
}


export async function loadSession() {
  const exist = await fs.existsSync(path.join(process.env.HOME, ".chiaro", "session.json"));
  if(!exist) {
    await initSession()
  };
  const load = JSON.stringify(require(path.join(process.env.HOME, ".chiaro", "session.json")))
  const chiaro = ChiaroClient.fromJSON(load)
  return chiaro;
}

export async function runCLI() {
  const [command] = yargs.argv._;
  const options = Object.assign({}, yargs.argv);
  delete options._;
  const data = await loadFiles(
    Object.entries(options).reduce((r, [k, v]) => {
      r[camelCase(k)] = String(v);
      return r;
    }, {})
  );
  switch (command) {
    case "init":
      return await initSession();
      break;
    default:
      return await callAPI(yargs.argv._[0], data);
      break;
  }
}
