// push to the global stack
@111
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@333
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@888
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer undefined 
@SP
M=M-1
@8
D=A
@undefined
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
// pop from pointer undefined 
@SP
M=M-1
@3
D=A
@undefined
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
// pop from pointer undefined 
@SP
M=M-1
@1
D=A
@undefined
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
// push to pointer undefined 
@3
D=A
@undefined
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer undefined 
@1
D=A
@undefined
A=M
AD=D+A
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
// push to pointer undefined 
@8
D=A
@undefined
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
// infinite loop
(INFINITE_LOOP)
@INFINITE_LOOP
0;JMP
