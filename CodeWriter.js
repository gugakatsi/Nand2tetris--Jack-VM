const fs = require('fs');

const { 
    PUSH_TO_STACK_HACK,
    POP_FROM_STACK_HACK,
    PUSH_TO_POINTER,
    PUSH_CONSTANT,
    POP_TO_POINTER,
    ADD_OP,
    SUB_OP,
    NEG_OP,
    EQ_OP,
    GT_OP,
    LT_OP,
    AND_OP,
    OR_OP,
    NOT_OP,
    PUSH_TO_POINTER_POINTER,
    POP_FROM_POINTER_POINTER,
    INF_LOOP_HACK,
    PUSH_STATIC_POINTER,
    POP_STATIC_POINTER,

    // Branching
    IF_GOTO,
    GOTO,
    LABEL,

    // Function-call-and-return
    WRITE_FUNCTION,
    INIT_FUNCTION_LOCAL_VARS,
    WRITE_CALL,
    WRITE_RETURN,

    // Bootstrap
    WRITE_BOOTSTRAP
 } = require('./HackAsmRoutines');
const { C_PUSH, C_POP } = require('./VM_TYPES');

// push pointer -> pop value from [segment] -> push to gstack
// pop pointer -> pop value from gstack -> push to segment[index]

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
    static SEGMENT_MAP = {
        local: "LCL",
        argument: "ARG",
        this: "THIS",
        that: "THAT",
        temp: 'TEMP',
    };
    
    static TEMP_BASE = 5; 
    static POINTER_BASE = 3; 
    static STATIC_BASE = 16; 

    static ARITHMETIC_OPS = {
        'add': {
            fn: ADD_OP,
            argsN: 2,
        },
        'sub': {
            fn: SUB_OP,
            argsN: 2,
        },
        'neg': {
            fn: NEG_OP,
            argsN: 1,
        },
        'eq': {
            fn: EQ_OP,
            argsN: 2,
        },
        'gt': {
            fn: GT_OP,
            argsN: 2,
        },
        'lt': {
            fn: LT_OP,
            argsN: 2,
        },
        'and': {
            fn: AND_OP,
            argsN: 2,
        },
        'or': {
            fn: OR_OP,
            argsN: 2,
        },
        'not': {
            fn: NOT_OP,
            argsN: 1,
        },
    };
    
    static PUSH_AND_POP_OPS = {
        [C_PUSH]: {
            fn: (segment, index, fileNameOnly) => {
                // console.log('FOR SEG', segment, '=>', CodeWriter.SEGMENT_MAP[segment]);

                if (!segment) {
                    return PUSH_TO_STACK_HACK(index);
                } else if (segment === 'pointer') {
                    return PUSH_TO_POINTER_POINTER(segment, index);
                } else if (segment === 'constant') {
                    return PUSH_TO_STACK_HACK(index);
                } else if (segment === 'static') {
                    return PUSH_STATIC_POINTER(fileNameOnly, segment, index);
                } else {
                    // local, args, this, that, temp
                    return PUSH_TO_POINTER(CodeWriter.SEGMENT_MAP[segment], index);
                }
                // TODO maybe R13-R15?
            },
        },
        [C_POP]: {
            fn: (segment, index, fileNameOnly) => {
                // console.log('FOR SEG', segment, '=>', CodeWriter.SEGMENT_MAP[segment]);
                if (!segment) {
                    return POP_FROM_STACK_HACK();
                } else if (segment === 'pointer') {
                    return POP_FROM_POINTER_POINTER(segment, index);
                }  else if (segment === 'constant') {
                    return POP_FROM_STACK_HACK();
                } else if (segment === 'static') {
                    return POP_STATIC_POINTER(fileNameOnly, segment, index);
                } else {
                    return POP_TO_POINTER(CodeWriter.SEGMENT_MAP[segment], index);
                }
            },
        },
    };

    functionArgsMap = {};

    constructor(outputFileName, nameOnly) {
        this.fileName = outputFileName;
        this.fileNameOnly = nameOnly;
        this.open(outputFileName);
        this.labelCounter = 0;
        this.returnCounter = 0;
    }

    reset() {
        this.labelCounter = 0;
    }

    setFileName(outputFileName) {
        this.fileName = outputFileName;
        // this.reset();
        // this.open(outputFileName);
    }
    
    open(fileName) {
        this.currentFileOutputStream = fs.createWriteStream(fileName);
    }

    // 1. Init pointers
    // 2. Call Sys.init
    writeBootstrapCode(entry) {

    }

    writeToOutFile(content) {
        this.currentFileOutputStream.write(content);
    }

    writeArithmetic(command) {
        if (['eq', 'gt', 'lt'].includes(command)) {
            const uniqueLabel = `${command.toUpperCase()}_${this.labelCounter++}`;
            this.writeToOutFile(CodeWriter.ARITHMETIC_OPS[command].fn(uniqueLabel));
        } else {
            this.writeToOutFile(CodeWriter.ARITHMETIC_OPS[command].fn());
        }
    }

    writePushPop(command, segment, index) {
        let asmCode;
        if (!index && index !== 0) {
            asmCode = CodeWriter.PUSH_AND_POP_OPS[command].fn(null, index);
        } else {
            asmCode = CodeWriter.PUSH_AND_POP_OPS[command].fn(segment, index, this.fileName);
        }

        this.writeToOutFile(asmCode);
    }

    /*
        1. Example: 'label LOOP_START' => (LOOP_START)
        2. 

    */
    writeLabel(label) {
        console.log('WRITE_LABEL', label);
        const asm = LABEL(label);
        this.writeToOutFile(asm);
    }

    /*
        1. goto MAIN_LOOP_START => jump directly
        2. 
    */
    writeGoto(label) {
        const asm = GOTO(label);
        this.writeToOutFile(asm);
    }

    /*
        1. if-goto LOOP_START => pop last gstack value + D; JGT (whatever is === 0)
    */
    writeIf(label) {
        const asm = IF_GOTO(label);
        this.writeToOutFile(asm);
    }

    /*
        1. function SimpleFunction.test 2
            ...
           return
        => (SimpleFunction.test)
            ...

        
        1. ($FileName-functionName)
        2. Save argsNumber in Map
    */

    // FIXME: file functionNaming
    writeFunction(functionName, nVars) {
        const funcCodeName = `${functionName}`;
        const asm = WRITE_FUNCTION(this.fileName, funcCodeName, nVars);
        const initVarsAsm = INIT_FUNCTION_LOCAL_VARS(funcCodeName, nVars);

        this.functionArgsMap[functionName] = {
            argsN: nVars,
            codeName: funcCodeName,
        };

        this.writeToOutFile(asm);
        this.writeToOutFile(initVarsAsm);
    }

    /* 
        1. Get argsN from map
        2. Plant address: store it in Stack
        3. Store: @ARGS, @LCL, @THIS, @THAT
        4. Adjust @ARGS, @LCL (consider argsN with @ARGS)
    */
    writeCall(functionName, nArgs) {
        const asm = WRITE_CALL(this.returnCounter, functionName, nArgs);
        this.writeToOutFile(asm);
        this.returnCounter++;
    }

    writeReturn() {
        const asm = WRITE_RETURN('none',' none');
        this.writeToOutFile(asm);
    }

    // FIXME: maybe inf loop ?
    close() {
        if (this.currentFileOutputStream) {
            this.currentFileOutputStream.end();
        }
    }
}

module.exports = CodeWriter;