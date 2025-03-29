const fs = require('fs');

const { INF_LOOP_HACK, POP_FROM_STACK_HACK } = require('HackAsmRoutines');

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
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                M=M+D    // Add top two values
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        }, 
        'sub': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                M=M-D    // Subtract top two values
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        },
        'neg': {
            fn: `
                @SP
                A=M-1
                M=-M    // Negate top value
            `,
            argsN: 1,
        },
        'eq': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                D=M-D
                @EQUAL_TRUE
                D;JEQ
                @SP
                A=M
                M=0      // False
                @END_EQ
                0;JMP
                (EQUAL_TRUE)
                @SP
                A=M
                M=-1     // True
                (END_EQ)
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        },
        'gt': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                D=M-D
                @GREATER_TRUE
                D;JGT
                @SP
                A=M
                M=0
                @END_GT
                0;JMP
                (GREATER_TRUE)
                @SP
                A=M
                M=-1
                (END_GT)
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        }, 
        'lt': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                D=M-D
                @LESS_TRUE
                D;JLT
                @SP
                A=M
                M=0
                @END_LT
                0;JMP
                (LESS_TRUE)
                @SP
                A=M
                M=-1
                (END_LT)
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        },
        'and': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                M=M&D    // Perform bitwise AND
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        }, 
        'or': {
            fn: `
                ${POP_FROM_STACK_HACK()}
                D=M
                ${POP_FROM_STACK_HACK()}
                M=M|D    // Perform bitwise OR
                @SP
                M=M+1    // Increment stack pointer
            `,
            argsN: 2,
        }, 
        'not': {
            fn: `
                @SP
                A=M-1
                M=!M     // Perform bitwise NOT
            `,
            argsN: 1,
        },
    };

    static PUSH_AND_POP_OPS = {
        'push': {
            fn: (segment, index ) => `
                // push ${segment} ${index}
                @${index}
                D=A
                ${PUSH_TO_POINTER(segment, index)}
                @SP
                M=M+1
            `,
            constantFn: (value) => `
                // push constant ${value}
                @${value}
                D=A
                ${PUSH_TO_STACK_HACK()}
            `,
        },
        'pop': {
            fn: (segment, index) => `
                // pop ${segment} ${index}
                ${POP_FROM_STACK_HACK()}
                @${segment}
                D=M
                @${index}
                D=D+A
                @R13
                M=D  // Store address
                @SP
                A=M
                D=M
                @R13
                A=M
                M=D
            `,
            constantFn: () => `
                // pop constant (INVALID)
            `,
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
        const asmCode = CodeWriter.ARITHMETIC_OPS[command].fn;
        this.writeToOutFile(asmCode)
    }

    // 
    writePushPop(command, segment, index) {
        let asmCode;
        if (segment === 'constant' && command === 'push') {
            asmCode = CodeWriter.PUSH_AND_POP_OPS.push.constantFn(index);
        } else {
            asmCode = CodeWriter.PUSH_AND_POP_OPS[command].fn(segment, index);
        }

        this.writeToOutFile(asmCode);   
    }

    close() {
        this.currentFileOutputStream.end(
            INF_LOOP_HACK()
        );
    }

}

module.exports = CodeWriter