const fs = require('fs');

const { INF_LOOP_HACK } = require('HackAsmRoutines');

/*

Name |      Location    |      Usage
----------------------------------------------
@SP = RAM[0] => Global Stack pointer 
@LCL = RAM[1] => Base address for locals
@ARG = RAM[2] => BA for args
@THIS = RAM[3] => BA for this
@THAT = RAM[4] => BA for that
@TEMP = RAM[5-12] => Holds temps segment
@R13-@R15 = RAM[13-15] => ?

*/

/*

!! push constant 7 
!! also goes to global stack

?? Write-arithmetic only works with global stack or?

POP_N_FROM_GLOBAL_STACK(n): // n = 0-1-2 
    - IF n == 0 => ''
    - Select Base address and decrease it -1
    - Save in D 
    - Decrease @SP -1
    - Save curr @SP val in M
    ? Increase ba of global stack?

WRITE_ARITHMETIC(command):
    - POP n arguments from GLOBAL STACK => SAVE THEM IN? D, M => LATER: (if args exceed?)
    - DO GIVEN OPERATION => ADD, SUB, NOT => SAVE THEM IN? => in M
    - SELECT ba of GLOBAL STACK
    - PUSH result back to GLOBAL STACK 
    - INCREASE GLOBAL STACK pointer base address @SP


?? address = THIS + 6
?? 
WRITE_PUSH_POP(command, segment, index): 
    !! constant segment is same as global stack => check later if there is case of pop constant index (probably not)
    - Find segment's base address in table
    - Select it
    - IF push set it to arg1, to segment[base + index]
    - IF pop save it to D from segment[base + index] => what is there is sequences => probably not! if there will be we could use R13-R15 helpers? probably not
    !! We could track last used pop save [D or M] and use it like that
*/

class CodeWriter {
    static ARITHMETIC_OPS = {
        'add': {
            fn: '',
            argsN: 2,
        }, 
        'sub': {
            fn: '',
            argsN: 2,
        },
        'neg': {
            fn: '',
            argsN: 1,
        },
        'eq': {
            fn: '',
            argsN: 2,
        },
        'gt': {
            fn: '',
            argsN: 2,
        }, 
        'lt': {
            fn: '',
            argsN: 2,
        },
        'and': {
            fn: '',
            argsN: 2,
        }, 
        'or': {
            fn: '',
            argsN: 2,
        }, 
        'not': {
            fn: '',
            argsN: 1,
        },
    };

    currentFileOutputStream;

    constructor(outputFileName) {
        this.open(outputFileName);
    }

    open(fileName) {
        this.currentFileOutputStream = fs.createWriteStream(fileName);
    }

    writeToOutFile(content) {
        this.currentFileOutputStream.write(content);
    }

    // ASM for 
    /*
        'add', 
        'sub', 
        'neg', 
        'eq', 
        'gt', 
        'lt', 
        'and', 
        'or', 
        'not'
    */
    writeArithmetic(command) {

    }

    // 
    writePushPop(comand, segment, index) {

    }

    close() {
        this.currentFileOutputStream.end(
            INF_LOOP_HACK()
        );
    }

}

module.exports = CodeWriter