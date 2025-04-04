// Initialize SP
@261
D=A
@SP
M=D

// Initialize LCL = 0
@0
D=A
@LCL
M=D

// Initialize ARG = 0
@0
D=A
@ARG
M=D

// Initialize THIS = 0
@0
D=A
@THIS
M=D

// Initialize THAT = 0
@0
D=A
@THAT
M=D

// TEMP
@5
D=A
@TEMP
M=D

// new function Sys.init
(Sys.init)
// Init local vars 0
@0
D=A
(Sys.init$LOOP)
@Sys.init$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Sys.init$LOOP
0;JMP
(Sys.init$END)
// push to the global stack
@6
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@8
D=A
@SP
A=M
M=D
@SP
M=M+1
// Call to Class1.set with 2 args
@RETURN_ADDRESS_0
D=A
@SP
A=M
M=D
@SP
M=M+1
@LCL
D=M
@SP
A=M
M=D
@SP
M=M+1
@ARG
D=M
@SP
A=M
M=D
@SP
M=M+1
@THIS
D=M
@SP
A=M
M=D
@SP
M=M+1
@THAT
D=M
@SP
A=M
M=D
@SP
M=M+1
@SP
D=M
@5
D=D-A
@2
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Class1.set
0;JMP
(RETURN_ADDRESS_0)
// pop from pointer TEMP 
@SP
M=M-1
@0
D=A
@TEMP
A=M
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D
// push to the global stack
@23
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@15
D=A
@SP
A=M
M=D
@SP
M=M+1
// Call to Class2.set with 2 args
@RETURN_ADDRESS_1
D=A
@SP
A=M
M=D
@SP
M=M+1
@LCL
D=M
@SP
A=M
M=D
@SP
M=M+1
@ARG
D=M
@SP
A=M
M=D
@SP
M=M+1
@THIS
D=M
@SP
A=M
M=D
@SP
M=M+1
@THAT
D=M
@SP
A=M
M=D
@SP
M=M+1
@SP
D=M
@5
D=D-A
@2
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Class2.set
0;JMP
(RETURN_ADDRESS_1)
// pop from pointer TEMP 
@SP
M=M-1
@0
D=A
@TEMP
A=M
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D
// Call to Class1.get with 0 args
@RETURN_ADDRESS_2
D=A
@SP
A=M
M=D
@SP
M=M+1
@LCL
D=M
@SP
A=M
M=D
@SP
M=M+1
@ARG
D=M
@SP
A=M
M=D
@SP
M=M+1
@THIS
D=M
@SP
A=M
M=D
@SP
M=M+1
@THAT
D=M
@SP
A=M
M=D
@SP
M=M+1
@SP
D=M
@5
D=D-A
@0
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Class1.get
0;JMP
(RETURN_ADDRESS_2)
// Call to Class2.get with 0 args
@RETURN_ADDRESS_3
D=A
@SP
A=M
M=D
@SP
M=M+1
@LCL
D=M
@SP
A=M
M=D
@SP
M=M+1
@ARG
D=M
@SP
A=M
M=D
@SP
M=M+1
@THIS
D=M
@SP
A=M
M=D
@SP
M=M+1
@THAT
D=M
@SP
A=M
M=D
@SP
M=M+1
@SP
D=M
@5
D=D-A
@0
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Class2.get
0;JMP
(RETURN_ADDRESS_3)
// new label WHILE
(WHILE)
// goto WHILE
@WHILE
0;JMP


// new function Class1.set
(Class1.set)
// Init local vars 0
@0
D=A
(Class1.set$LOOP)
@Class1.set$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Class1.set$LOOP
0;JMP
(Class1.set$END)
// push to pointer ARG 
@0
D=A
@ARG
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// pop static  
@SP
M=M-1
@SP
A=M
D=M
@Class1.0
M=D
// push to pointer ARG 
@1
D=A
@ARG
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// pop static  
@SP
M=M-1
@SP
A=M
D=M
@Class1.1
M=D
// push to the global stack
@0
D=A
@SP
A=M
M=D
@SP
M=M+1
// return with none
@LCL
D=M
@R13
M=D        // temporarily store the endFrame
@R13
D=M
@5
A=D-A      // get the return address
D=M
@R14
M=D        // temporarily store the return address
@ARG
D=M
@0
D=D+A
// store the result temporarily
@R15
M=D
// get the top element of stack
@SP
M=M-1
A=M
D=M
// store the top value
@R15
A=M
M=D
// set the SP
@ARG
D=M
@SP
M=D+1
// restore scene
@R13
D=M
@R15
M=D
@R15
M=M-1
A=M
D=M
@THAT
M=D
@R15
M=M-1
A=M
D=M
@THIS
M=D
@R15
M=M-1
A=M
D=M
@ARG
M=D
@R15
M=M-1
A=M
D=M
@LCL
M=D
// goto return address
@R14
A=M
0;JMP
// new function Class1.get
(Class1.get)
// Init local vars 0
@0
D=A
(Class1.get$LOOP)
@Class1.get$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Class1.get$LOOP
0;JMP
(Class1.get$END)
// push static 
@Class1.0
D=M
@SP
A=M
M=D
@SP
M=M+1
// push static 
@Class1.1
D=M
@SP
A=M
M=D
@SP
M=M+1
// SUB OP
// pop from the global stack
@SP
M=M-1
@SP
A=M
D=M
// pop from the global stack
@SP
M=M-1
@SP
A=M
A=M
D=A-D
@SP
A=M
M=D
@SP
M=M+1
// return with none
@LCL
D=M
@R13
M=D        // temporarily store the endFrame
@R13
D=M
@5
A=D-A      // get the return address
D=M
@R14
M=D        // temporarily store the return address
@ARG
D=M
@0
D=D+A
// store the result temporarily
@R15
M=D
// get the top element of stack
@SP
M=M-1
A=M
D=M
// store the top value
@R15
A=M
M=D
// set the SP
@ARG
D=M
@SP
M=D+1
// restore scene
@R13
D=M
@R15
M=D
@R15
M=M-1
A=M
D=M
@THAT
M=D
@R15
M=M-1
A=M
D=M
@THIS
M=D
@R15
M=M-1
A=M
D=M
@ARG
M=D
@R15
M=M-1
A=M
D=M
@LCL
M=D
// goto return address
@R14
A=M
0;JMP
// new function Class2.set
(Class2.set)
// Init local vars 0
@0
D=A
(Class2.set$LOOP)
@Class2.set$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Class2.set$LOOP
0;JMP
(Class2.set$END)
// push to pointer ARG 
@0
D=A
@ARG
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// pop static  
@SP
M=M-1
@SP
A=M
D=M
@Class2.0
M=D
// push to pointer ARG 
@1
D=A
@ARG
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// pop static  
@SP
M=M-1
@SP
A=M
D=M
@Class2.1
M=D
// push to the global stack
@0
D=A
@SP
A=M
M=D
@SP
M=M+1
// return with none
@LCL
D=M
@R13
M=D        // temporarily store the endFrame
@R13
D=M
@5
A=D-A      // get the return address
D=M
@R14
M=D        // temporarily store the return address
@ARG
D=M
@0
D=D+A
// store the result temporarily
@R15
M=D
// get the top element of stack
@SP
M=M-1
A=M
D=M
// store the top value
@R15
A=M
M=D
// set the SP
@ARG
D=M
@SP
M=D+1
// restore scene
@R13
D=M
@R15
M=D
@R15
M=M-1
A=M
D=M
@THAT
M=D
@R15
M=M-1
A=M
D=M
@THIS
M=D
@R15
M=M-1
A=M
D=M
@ARG
M=D
@R15
M=M-1
A=M
D=M
@LCL
M=D
// goto return address
@R14
A=M
0;JMP
// new function Class2.get
(Class2.get)
// Init local vars 0
@0
D=A
(Class2.get$LOOP)
@Class2.get$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Class2.get$LOOP
0;JMP
(Class2.get$END)
// push static 
@Class2.0
D=M
@SP
A=M
M=D
@SP
M=M+1
// push static 
@Class2.1
D=M
@SP
A=M
M=D
@SP
M=M+1
// SUB OP
// pop from the global stack
@SP
M=M-1
@SP
A=M
D=M
// pop from the global stack
@SP
M=M-1
@SP
A=M
A=M
D=A-D
@SP
A=M
M=D
@SP
M=M+1
// return with none
@LCL
D=M
@R13
M=D        // temporarily store the endFrame
@R13
D=M
@5
A=D-A      // get the return address
D=M
@R14
M=D        // temporarily store the return address
@ARG
D=M
@0
D=D+A
// store the result temporarily
@R15
M=D
// get the top element of stack
@SP
M=M-1
A=M
D=M
// store the top value
@R15
A=M
M=D
// set the SP
@ARG
D=M
@SP
M=D+1
// restore scene
@R13
D=M
@R15
M=D
@R15
M=M-1
A=M
D=M
@THAT
M=D
@R15
M=M-1
A=M
D=M
@THIS
M=D
@R15
M=M-1
A=M
D=M
@ARG
M=D
@R15
M=M-1
A=M
D=M
@LCL
M=D
// goto return address
@R14
A=M
0;JMP
