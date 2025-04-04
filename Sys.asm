// Manually setting cause @TEMP is not defined by .tst file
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
@4000
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 0
@SP
M=M-1
@SP
A=M
D=M
@THIS
M=D
// push to the global stack
@5000
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 1
@SP
M=M-1
@SP
A=M
D=M
@THAT
M=D
// Call to Sys.main with 0 args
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
@0
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Sys.main
0;JMP
(RETURN_ADDRESS_0)
// pop from pointer TEMP 
@SP
M=M-1
@1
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
// new label LOOP
(LOOP)
// goto LOOP
@LOOP
0;JMP
// new function Sys.main
(Sys.main)
// Init local vars 5
@5
D=A
(Sys.main$LOOP)
@Sys.main$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Sys.main$LOOP
0;JMP
(Sys.main$END)
// push to the global stack
@4001
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 0
@SP
M=M-1
@SP
A=M
D=M
@THIS
M=D
// push to the global stack
@5001
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 1
@SP
M=M-1
@SP
A=M
D=M
@THAT
M=D
// push to the global stack
@200
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer LCL 
@SP
M=M-1
@1
D=A
@LCL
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
@40
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer LCL 
@SP
M=M-1
@2
D=A
@LCL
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
@6
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer LCL 
@SP
M=M-1
@3
D=A
@LCL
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
@123
D=A
@SP
A=M
M=D
@SP
M=M+1
// Call to Sys.add12 with 1 args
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
@1
D=D-A
@ARG
M=D
@SP
D=M
@LCL
M=D
@Sys.add12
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
// push to pointer LCL 
@0
D=A
@LCL
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer LCL 
@1
D=A
@LCL
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer LCL 
@2
D=A
@LCL
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer LCL 
@3
D=A
@LCL
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer LCL 
@4
D=A
@LCL
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// ADD OP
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
D=D+A
@SP
A=M
M=D
@SP
M=M+1
// ADD OP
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
D=D+A
@SP
A=M
M=D
@SP
M=M+1
// ADD OP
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
D=D+A
@SP
A=M
M=D
@SP
M=M+1
// ADD OP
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
D=D+A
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
// new function Sys.add12
(Sys.add12)
// Init local vars 0
@0
D=A
(Sys.add12$LOOP)
@Sys.add12$END
D;JLE
// push the value into stack
@SP
A=M
M=0
@SP
M=M+1
D=D-1
@Sys.add12$LOOP
0;JMP
(Sys.add12$END)
// push to the global stack
@4002
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 0
@SP
M=M-1
@SP
A=M
D=M
@THIS
M=D
// push to the global stack
@5002
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop pointer-pointer 1
@SP
M=M-1
@SP
A=M
D=M
@THAT
M=D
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
// push to the global stack
@12
D=A
@SP
A=M
M=D
@SP
M=M+1
// ADD OP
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
D=D+A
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
// infinite loop
(INFINITE_LOOP)
@INFINITE_LOOP
0;JMP
