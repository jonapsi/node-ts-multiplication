import { argv } from 'node:process';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';


export const yarg = yargs(hideBin(process.argv))
    .option('b',{
        alias:'base',
        type:'number',
        demandOption:true,
        describe:'Número a la cual perteneserá la tabla'
    })
    .option('l', {
        alias:'limit',
        type:'number',
        describe:'limite hasta el cual se multiplicará',
        default:10,
    })
    .option('s', {
        alias:'show',
        type: 'boolean',
        describe:'Se imprime o no la tabla',
        default:false,
    })
    .option('n', {
        alias:'name',
        type:'string',
        default:'table',
        describe:'File Name'
    })
    .option('d', {
        alias: 'destination',
        type:'string',
        default:'/outputs',
        describe:'file destination'
    })
    .check( (argv: any, option: any) => {
        if (argv.b < 1 ) throw 'Error: base must be greater than 0';
        return true;
    })
    .parseSync();