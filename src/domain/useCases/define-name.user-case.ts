

export interface DefineNameUserCase {
    execute: (options: DefineNameOptions) => string;
}

export interface DefineNameOptions {
    name?: string;
}


export class DefineName implements DefineNameUserCase {
    constructor (){}
    

    execute( { name= 'table' }: DefineNameOptions ) {
        
        return name;
    }
}