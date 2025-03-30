
                        // push constant 7
                        @7
                        D=A
                        
        // push to the global stack

        @undefined
        D=A
        @SP
        A=M
        M=D
        @SP
        M=M+1 

        // end of the global stack push
    
                    
                        // push local 2
                        @2
                        D=A
                        @LCL
                        A=M+D
                        D=M
                        
        // push to the global stack

        @undefined
        D=A
        @SP
        A=M
        M=D
        @SP
        M=M+1 

        // end of the global stack push
    
                    
    // infinite loop end
    (INFINITE_LOOP)
    @INFINITE_LOOP
    0;JMP