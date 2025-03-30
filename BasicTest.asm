// push to the global stack
@10
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from the global stack
@SP
M=M-1
A=M
// push to the global stack
@21
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@22
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer
@SP
M=M-1
@2
D=A
@ARG
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D
// pop from pointer
@SP
M=M-1
@1
D=A
@ARG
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
@36
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer
@SP
M=M-1
@6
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
@42
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@45
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer
@SP
M=M-1
@5
D=A
@THAT
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D
// pop from pointer
@SP
M=M-1
@2
D=A
@THAT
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
@510
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer
@SP
M=M-1
@6
D=A
@undefined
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
// push to pointer
@5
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
// push to pointer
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
// SUB OP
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
D=D-A
@SP
A=M
M=D
@SP
M=M+1
// push to pointer
@6
D=A
@THIS
A=M
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push to pointer
@6
D=A
@THIS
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
// SUB OP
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
D=D-A
@SP
A=M
M=D
@SP
M=M+1
// push to pointer
@6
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
