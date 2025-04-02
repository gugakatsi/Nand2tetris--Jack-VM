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
// pop pointer-pointer 1
@SP
M=M-1
@1
D=A
@THIS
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
@0
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer THAT 
@SP
M=M-1
@0
D=A
@THAT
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
@1
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer THAT 
@SP
M=M-1
@1
D=A
@THAT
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
@2
D=A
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
// pop from pointer ARG 
@SP
M=M-1
@0
D=A
@ARG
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
// new label MAIN_LOOP_START
(MAIN_LOOP_START)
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
// if-goto COMPUTE_ELEMENT
// pop from the global stack
@SP
M=M-1
@SP
A=M
D=M
@COMPUTE_ELEMENT
D;JNE
// goto END_PROGRAM
@END_PROGRAM
0;JMP
// new label COMPUTE_ELEMENT
(COMPUTE_ELEMENT)
// push to pointer THAT 
@0
D=A
@THAT
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer THAT 
@1
D=A
@THAT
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
// pop from pointer THAT 
@SP
M=M-1
@2
D=A
@THAT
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
// push pointer-pointer 1
@1
D=A
@THAT
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@1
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
// pop pointer-pointer 1
@SP
M=M-1
@1
D=A
@THIS
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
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
@1
D=A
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
// pop from pointer ARG 
@SP
M=M-1
@0
D=A
@ARG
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
// goto MAIN_LOOP_START
@MAIN_LOOP_START
0;JMP
// new label END_PROGRAM
(END_PROGRAM)
// infinite loop
(INFINITE_LOOP)
@INFINITE_LOOP
0;JMP
