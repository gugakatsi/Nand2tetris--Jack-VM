// push to the global stack
@0
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer LCL 
@SP
M=M-1
@0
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
// new label LOOP_START
(LOOP_START)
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
// pop from pointer LCL 
@SP
M=M-1
@0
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
// if-goto LOOP_START
// pop from the global stack
@SP
M=M-1
@SP
A=M
D=M
@LOOP_START
D; JNE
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
// infinite loop
(INFINITE_LOOP)
@INFINITE_LOOP
0;JMP
