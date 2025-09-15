import { CreateTable } from "../domain/useCases/create-table.use-case.js";
import { DefineDestination } from "../domain/useCases/define-destination.user-case.js";
import { DefineName } from "../domain/useCases/define-name.user-case.js";
import { SaveFile } from "../domain/useCases/save-file.use-case.js";



interface RunOptions {
    base: number;
    limit: number;
    show: boolean;
    name: string;
    destination: string;
}

export class ServerApp {


    static run({base, limit, show, name, destination}: RunOptions) {
        console.log(`Server Running...`);
        const table = new CreateTable().execute({ base, limit });
        const nameFile = new DefineName().execute({ name });
        const destinationFile = new DefineDestination().execute({destination});
        const wasCreated = new SaveFile().execute({ fileContent: table, destination: destinationFile, fileName: nameFile});

        if ( show ) console.log(table);

        ( wasCreated ) 
            ? console.log('File Created!')
            : console.log('File not Created');
    }
}