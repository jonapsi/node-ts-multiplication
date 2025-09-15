

export interface DefineDestinationUserCase {
    execute: (options : DefineDestinationOptions) => string;
}

export interface DefineDestinationOptions {
    destination?: string;
}


export class DefineDestination implements DefineDestinationUserCase {
    constructor (){}


    execute({destination = 'outputs/here'}: DefineDestinationOptions) {
        return destination;
    }
    
    
}