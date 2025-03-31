// push to the global stack
@17
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@17
D=A
@SP
A=M
M=D
@SP
M=M+1
// EQ OP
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
D=M-D
@EQ_0_TRUE
D;JEQ
@SP
A=M
M=0
@EQ_0_END
0;JMP
(EQ_0_TRUE)
@SP
A=M
M=-1
(EQ_0_END)
@SP
M=M+1
// push to the global stack
@17
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@16
D=A
@SP
A=M
M=D
@SP
M=M+1
// EQ OP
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
D=M-D
@EQ_1_TRUE
D;JEQ
@SP
A=M
M=0
@EQ_1_END
0;JMP
(EQ_1_TRUE)
@SP
A=M
M=-1
(EQ_1_END)
@SP
M=M+1
// push to the global stack
@16
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@17
D=A
@SP
A=M
M=D
@SP
M=M+1
// EQ OP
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
D=M-D
@EQ_2_TRUE
D;JEQ
@SP
A=M
M=0
@EQ_2_END
0;JMP
(EQ_2_TRUE)
@SP
A=M
M=-1
(EQ_2_END)
@SP
M=M+1
// push to the global stack
@892
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@891
D=A
@SP
A=M
M=D
@SP
M=M+1
// LT OP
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
D=M-D
@LT_3_TRUE
D;JLT
@SP
A=M
M=0
@LT_3_END
0;JMP
(LT_3_TRUE)
@SP
A=M
M=-1
(LT_3_END)
@SP
M=M+1
// push to the global stack
@891
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@892
D=A
@SP
A=M
M=D
@SP
M=M+1
// LT OP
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
D=M-D
@LT_4_TRUE
D;JLT
@SP
A=M
M=0
@LT_4_END
0;JMP
(LT_4_TRUE)
@SP
A=M
M=-1
(LT_4_END)
@SP
M=M+1
// push to the global stack
@891
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@891
D=A
@SP
A=M
M=D
@SP
M=M+1
// LT OP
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
D=M-D
@LT_5_TRUE
D;JLT
@SP
A=M
M=0
@LT_5_END
0;JMP
(LT_5_TRUE)
@SP
A=M
M=-1
(LT_5_END)
@SP
M=M+1
// push to the global stack
@32767
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@32766
D=A
@SP
A=M
M=D
@SP
M=M+1
// GT OP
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
D=M-D
@GT_6_TRUE
D;JGT
@SP
A=M
M=0
@GT_6_END
0;JMP
(GT_6_TRUE)
@SP
A=M
M=-1
(GT_6_END)
@SP
M=M+1
// push to the global stack
@32766
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@32767
D=A
@SP
A=M
M=D
@SP
M=M+1
// GT OP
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
D=M-D
@GT_7_TRUE
D;JGT
@SP
A=M
M=0
@GT_7_END
0;JMP
(GT_7_TRUE)
@SP
A=M
M=-1
(GT_7_END)
@SP
M=M+1
// push to the global stack
@32766
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@32766
D=A
@SP
A=M
M=D
@SP
M=M+1
// GT OP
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
D=M-D
@GT_8_TRUE
D;JGT
@SP
A=M
M=0
@GT_8_END
0;JMP
(GT_8_TRUE)
@SP
A=M
M=-1
(GT_8_END)
@SP
M=M+1
// push to the global stack
@57
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@31
D=A
@SP
A=M
M=D
@SP
M=M+1
// push to the global stack
@53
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
// push to the global stack
@112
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
// NEG OP
@SP
A=M-1
M=-M
// AND OP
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
M=D&M
@SP
M=M+1
// push to the global stack
@82
D=A
@SP
A=M
M=D
@SP
M=M+1
// OR OP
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
M=D|M
@SP
M=M+1
// NOT OP
@SP
A=M-1
M=!M
// infinite loop
(INFINITE_LOOP)
@INFINITE_LOOP
0;JMP
