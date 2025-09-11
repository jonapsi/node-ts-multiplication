let b = 5;
let limit = 10;
let content = '';
let header = `
*****************************
        Tabla del ${b}
*****************************\n`;
for (let i = 1; i <= limit; i++) {
    content += `${b} X ${i} = ${b * i}\n`;
    console.log(header + content);
}
export {};
//# sourceMappingURL=index.js.map