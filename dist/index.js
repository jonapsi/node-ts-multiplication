import fs from 'node:fs';
import { yarg } from './plugins/yargs.plugin.js';
const { b: base, l: limit, s: show } = yarg;
(async () => {
    await main();
})();
async function main() {
    console.log(yarg);
}
let outputPath = "outputs/multiplicationTables";
let content = '';
let header = `
*****************************
        Tabla del ${base}
*****************************\n`;
for (let i = 1; i <= limit; i++) {
    content += `${base} X ${i} = ${base * i}\n`;
}
let outputMessage = header + content;
fs.mkdirSync(outputPath, { recursive: true });
fs.writeFileSync(`${outputPath}/tabla-${base}.txt`, outputMessage);
if (show) {
    console.log(outputMessage);
}
//# sourceMappingURL=index.js.map