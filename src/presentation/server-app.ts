import { CreateTable } from "../domain/useCases/create-table.use-case.js";
import { SaveFile } from "../domain/useCases/save-file.use-case.js";



interface RunOptions {
    base: number;
    limit: number;
    show: boolean;
}

export class ServerApp {


    static run({base, limit, show}: RunOptions) {
        console.log(`Server Running...`);
        const table = new CreateTable().execute({ base, limit });
        const wasCreated = new SaveFile().execute({ fileContent: table, destination: `outputs/multiplications/${base}`});

        if ( show ) console.log(table);

        ( wasCreated ) 
            ? console.log('File Created!')
            : console.log('File not Created');
    }
}