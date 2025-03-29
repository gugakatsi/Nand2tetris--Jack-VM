// push constant 7
// push 2
// push x
// and @SP++
const PUSH_TO_STACK_HACK = (value) => {
    return `
        // push to the global stack

        @${value}
        D=A
        @SP
        A=M
        M=D
        @SP
        M=M+1 

        // end of the global stack push
    `;
};

// pop last value from stack and @SP--
const POP_FROM_STACK_HACK = () => {
    return `
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    `;
};

// Pop two values and perform an arithmetic operation
const POP_FROM_STACK_AND_DO_ARITH_HACK = (operation) => {
    return `
        // pop first operand from stack
        @SP     
        M=M-1   
        A=M     
        D=M    
        
        // pop second operand from stack
        @SP
        M=M-1
        A=M
        ${operation}  
        
        // push result back onto the stack
        @SP
        A=M
        M=D
        @SP
        M=M+1

        // end of pop from stack and do arithmetic
    `;
};

// push constant 7 
// push this 6
// push local 0
// push argument 3

// - retrieve value from @memory_segment => removes it?
// - saves it in R13
// - push to global stack
const PUSH_TO_POINTER = (segment, index) => {
    return `
        // Push ${segment} ${index} to stack
        @${index}
        D=A
        @${segment}
        A=D+M   // Get the actual memory address
        D=M     // Retrieve value from segment[index]
        
        // Push value to stack
        @SP
        A=M
        M=D
        @SP
        M=M+1
        
        // End push ${segment} ${index}
    `;
};

const PUSH_CONSTANT = (value) => {
    return `
        // Push constant ${value} to stack
        @${value}
        D=A
        
        @SP
        A=M
        M=D
        @SP
        M=M+1
        
        // End push constant ${value}
    `;
};

// - Takes top value from global stack => @SP--
// - pushes to @memory_segment[index]
const POP_TO_POINTER = (segment, index) => {
    return `
        // Pop top value from stack into ${segment} ${index}

        @${index}
        D=A
        @${segment}
        D=D+M  // Compute address of segment[index]
        @R13
        M=D    // Store computed address in R13
        
        // Pop value from stack
        @SP
        M=M-1
        A=M
        D=M    // Store popped value in D
        
        // Store value in segment[index]
        @R13
        A=M
        M=D

        // End pop ${segment} ${index}
    `;
};

const INF_LOOP_HACK = () => {
    return `
    // infinite loop end
    (INFINITE_LOOP)
    @INFINITE_LOOP
    0;JMP`;
};

module.exports = {
    PUSH_TO_STACK_HACK,
    POP_FROM_STACK_HACK,
    POP_FROM_STACK_AND_DO_ARITH_HACK,
    PUSH_TO_POINTER,
    PUSH_CONSTANT,
    POP_TO_POINTER,
    INF_LOOP_HACK
}
