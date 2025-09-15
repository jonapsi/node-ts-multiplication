import fs from 'fs';




export interface SaveFileUserCase {
    execute: ( options: SaveFileOptions ) => boolean;
}

export interface SaveFileOptions {
    fileContent: string;
    destination?: string;
    fileName?: string;
}

export class SaveFile implements SaveFileUserCase {


    constructor(
        //dependencias, Repositorio
    ){ }

    execute( {
        fileContent, 
        destination = 'outputs/multiplications',
        fileName = 'tabla',
        }: SaveFileOptions): boolean {

            try {
                fs.mkdirSync(destination, {recursive: true});
                fs.writeFileSync(`${destination}/${fileName}.txt`, fileContent);
                return true;
            } catch (error) {
                console.log(error);
                return false;
                
            }
        
        
    }
}