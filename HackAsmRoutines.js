// push to stack
const PUSH_TO_STACK_HACK = (value) => {
    return (
        "// push to the global stack\n" +
        `@${value}\n` +
        "D=A\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

// pop from stack
const POP_FROM_STACK_HACK = () => {
    return (
        "// pop from the global stack\n" +
        "@SP\n" +
        "M=M-1\n" +
        "@SP\n" +
        "A=M\n"
    );
};

// push to pointer
const PUSH_TO_POINTER = (segment, index) => {
    return (
        `// push to pointer ${segment} \n` +
        `@${index}\n` +
        "D=A\n" +
        `@${segment}\n` +
        "A=M\n" +
        "AD=D+A\n" +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

const POP_FROM_POINTER_POINTER = (segment, index) => {
    const seg = index === 0 ? "R3" : "R4";
    return (
        `// pop pointer-pointer ${index}\n` +
        "@SP\n" +
        "M=M-1\n" +
        "@SP\n" +
        "A=M\n" +
        "D=M\n" +
        `@${seg}\n` +
        "M=D\n"
    );
};

const PUSH_STATIC_POINTER = (segment, index) => {
    return(
        `// push static \n` +
        `@StaticTest.${index}\n` +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    )
};

const POP_STATIC_POINTER = (segment, index) => {
    return(
        `// pop static  \n` +
        "@SP\n" +
        "M=M-1\n" +
        "@SP\n" +
        "A=M\n" +
        "D=M\n" +
        `@StaticTest.${index}\n` +
        "M=D\n"
    )
};

const PUSH_TO_POINTER_POINTER = (segemnt, index) => {
    const seg = index === 0 ? "R3" : "R4";
    return (
        `// push pointer-pointer ${index}\n` +
        `@${seg}\n` +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" 
    );
};

// push constant
const PUSH_CONSTANT = (value) => {
    return (
        "// push constant\n" +
        `@${value}\n` +
        "D=A\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

// pop to pointer
const POP_TO_POINTER = (segment, index) => {
    return (
        `// pop from pointer ${segment} \n` +
        "@SP\n" +
        "M=M-1\n" +
        `@${index}\n` +
        "D=A\n" +
        `@${segment}\n` +
        "A=M\n" +
        "AD=D+A\n" +
        "@R13\n" +
        "M=D\n" +
        "@SP\n" +
        "A=M\n" +
        "D=M\n" +
        "@R13\n" +
        "A=M\n" +
        "M=D\n"
    );
};

// arithmetic operations
const ADD_OP = () => {
    return (
        "// ADD OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "A=M\n" +
        "D=D+A\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

const SUB_OP = () => {
    return (
        "// SUB OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "A=M\n" +
        "D=A-D\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

const NEG_OP = () => {
    return (
        "// NEG OP\n" +
        "@SP\n" +
        "A=M-1\n" +
        "M=-M\n"
    );
};

const EQ_OP = (uniqueLabel) => {
    return (
        "// EQ OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "D=M-D\n" +
        `@${uniqueLabel}_TRUE\n` +
        "D;JEQ\n" +
        "@SP\n" +
        "A=M\n" +
        "M=0\n" +
        `@${uniqueLabel}_END\n` +
        "0;JMP\n" +
        `(${uniqueLabel}_TRUE)\n` +
        "@SP\n" +
        "A=M\n" +
        "M=-1\n" +
        `(${uniqueLabel}_END)\n` +
        "@SP\n" +
        "M=M+1\n"
    );
};

const GT_OP = (uniqueLabel) => {
    return (
        "// GT OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "D=M-D\n" +
        `@${uniqueLabel}_TRUE\n` +
        "D;JGT\n" +
        "@SP\n" +
        "A=M\n" +
        "M=0\n" +
        `@${uniqueLabel}_END\n` +
        "0;JMP\n" +
        `(${uniqueLabel}_TRUE)\n` +
        "@SP\n" +
        "A=M\n" +
        "M=-1\n" +
        `(${uniqueLabel}_END)\n` +
        "@SP\n" +
        "M=M+1\n"
    );
};

const LT_OP = (uniqueLabel) => {
    return (
        "// LT OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "D=M-D\n" +
        `@${uniqueLabel}_TRUE\n` +
        "D;JLT\n" +
        "@SP\n" +
        "A=M\n" +
        "M=0\n" +
        `@${uniqueLabel}_END\n` +
        "0;JMP\n" +
        `(${uniqueLabel}_TRUE)\n` +
        "@SP\n" +
        "A=M\n" +
        "M=-1\n" +
        `(${uniqueLabel}_END)\n` +
        "@SP\n" +
        "M=M+1\n"
    );
};

const AND_OP = () => {
    return (
        "// AND OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "M=D&M\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

const OR_OP = () => {
    return (
        "// OR OP\n" +
        POP_FROM_STACK_HACK() +
        "D=M\n" +
        POP_FROM_STACK_HACK() +
        "M=D|M\n" +
        "@SP\n" +
        "M=M+1\n"
    );
};

const NOT_OP = () => {
    return (
        "// NOT OP\n" +
        "@SP\n" +
        "A=M-1\n" +
        "M=!M\n"
    );
};

// Infinite loop
const INF_LOOP_HACK = () => {
    return (
        "// infinite loop\n" +
        "(INFINITE_LOOP)\n" +
        "@INFINITE_LOOP\n" +
        "0;JMP\n"
    );
};

/*

    Branching:
        If-goto 
        goto
        Label

*/
const IF_GOTO = (label) => {
    return(
        `// if-goto ${label}\n` +
        POP_FROM_STACK_HACK() +
        `D=M\n` +
        `@${label}\n` +
        'D;JNE\n'
    )
};

const GOTO = (label) => {
    return(
        `// goto ${label}\n` + 
        `@${label}\n` +
        "0;JMP\n"
    )
};

const LABEL = (label) => {
    return(
        `// new label ${label}\n` +
        `(${label})\n`
    )
};

/*
    Function-call-and-return:
        writeFunction
        writeReturn
        writeCall
*/
const WRITE_FUNCTION = (fileName, functionName, argsN) => {
    return (
        `// new function ${functionName}\n` +
        `(${fileName-functionName})\n` 
    )
};

const WRITE_RETURN = (returnValue, argsN) => {
    return (
        `// return with ${returnValue}\n` +
        "@LCL\n" +
        "D=M\n" +
        "@R11\n" +
        "M=D\n" +
        "@5\n" +
        "A=D-A\n" +
        "D=M\n" +
        "@R12\n" +
        "M=D\n" +
        "@ARG\n" +
        "D=M\n" +
        `@${argsN}\n` +
        "D=D+A\n" +
        "@R13\n" +
        "M=D\n" +
        "@SP\n" +
        "AM=M-1\n" +
        "D=M\n" +
        "@R13\n" +
        "A=M\n" +
        "M=D\n" +
        "@ARG\n" +
        "D=M\n" +
        "@SP\n" +
        "M=D+1\n" +
        "@R11\n" +
        "D=M-1\n" +
        "AM=D\n" +
        "D=M\n" +
        "@THAT\n" +
        "M=D\n" +
        "@R11\n" +
        "D=M-1\n" +
        "AM=D\n" +
        "D=M\n" +
        "@THIS\n" +
        "M=D\n" +
        "@R11\n" +
        "D=M-1\n" +
        "AM=D\n" +
        "D=M\n" +
        "@ARG\n" +
        "M=D\n" +
        "@R11\n" +
        "D=M-1\n" +
        "AM=D\n" +
        "D=M\n" +
        "@LCL\n" +
        "M=D\n" +
        "@R12\n" +
        "A=M\n" +
        "0;JMP\n"
    );
};

const WRITE_CALL = (returnCount, codeFunctionName, argsN) => {
    return (
        `// Call to ${codeFunctionName} with ${argsN} args\n` +
        `@RETURN_ADDRESS_${returnCount}\n` +
        "D=A\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" +

        "@LCL\n" +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" +
        "@ARG\n" +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" +
        "@THIS\n" +
        "D=M\n" +
        "@SP\n" +
        "A=M\n" + 
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" +
        "@THAT\n" +
        "D=M\n" + 
        "@SP\n" +
        "A=M\n" +
        "M=D\n" +
        "@SP\n" +
        "M=M+1\n" +
        
        "@SP\n" +
        "D=M\n" + 
        "@5\n" +
        "D=D-A\n" +
        `@${argsN}\n` +
        "D=D-A\n" +
        "@ARG\n" +
        "M=D\n" +
        "@SP\n" +
        "D=M\n" +
        "@LCL\n" +
        "M=D\n" +
    
        `@${codeFunctionName}\n` +
        `0;JMP\n` +

        `(RETURN_ADDRESS_${returnCount})\n`
    )
};

// WRITE BOOTSTRAP CODE
const WRITE_BOOTSTRAP = () => {

};

module.exports = {
    POP_STATIC_POINTER,
    PUSH_STATIC_POINTER,
    POP_FROM_POINTER_POINTER,
    PUSH_TO_POINTER_POINTER,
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

    // Branching
    IF_GOTO,
    GOTO,
    LABEL,

    // Function-call-and-return
    WRITE_FUNCTION,
    WRITE_CALL,
    WRITE_RETURN,

    // Bootstrap
    WRITE_BOOTSTRAP,

    INF_LOOP_HACK,
};
