// push to the global stack
@3030
D=A
@SP
A=M
M=D
@SP
M=M+1
// push pointer-pointer 0
@SP
M=M-1
@0
D=A
@3
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D 
@3040
D=A
@SP
A=M
M=D
@SP
M=M+1
// push pointer-pointer 1
@SP
M=M-1
@1
D=A
@3
AD=D+A
@R13
M=D
@SP
A=M
D=M
@R13
A=M
M=D
@32
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer THIS 
@SP
M=M-1
@2
D=A
@THIS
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
@46
D=A
@SP
A=M
M=D
@SP
M=M+1
// pop from pointer THAT 
@SP
M=M-1
@6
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
// push pointer-pointer 0
@0
D=A
@3
AD=D+A
D=M
@SP
A=M
M=D
@SP
M=M+1
// push pointer-pointer 1
@1
D=A
@3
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
// push to pointer THIS 
@2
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
// push to pointer THAT 
@6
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
