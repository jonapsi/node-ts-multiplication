import { yarg } from "./plugins/yargs.plugin.js";
import { ServerApp } from "./presentation/server-app.js";


(async() => {
    await main()
})();

async function main() {
    const {b: base, l:limit, s: show} = yarg;
    console.log( ServerApp.run({ base, limit, show }) )
}