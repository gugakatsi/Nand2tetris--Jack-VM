// push to the global stack
@7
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
// ADD OP
// pop from the global stack
@SP
M=M-1
A=M
D=M
// pop from the global stack
@SP
M=M-1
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
