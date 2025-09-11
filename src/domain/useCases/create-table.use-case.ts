

export interface CreateTableUseCase {
    execute: ( options: CreatetableOptions ) => string;
}

export interface CreatetableOptions {
    base: number;
    limit?: number;
}

export class CreateTable implements CreateTableUseCase {

    constructor(
        //Inyección de dependencias
    ) { }

    execute({ base, limit=10 }: CreatetableOptions) {
        let content = '';
        for (let i: number = 1; i <= limit; i++) {
        content += `${base} X ${i} = ${base*i}\n`;
        }
        return content;
    }
}