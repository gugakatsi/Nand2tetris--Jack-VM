
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                M=M+D
                @SP
                M=M+1
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                M=M-D
                @SP
                M=M+1
            
                @SP
                A=M-1
                M=-M
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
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
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M-D
                @GT_1_TRUE
                D;JGT
                @SP
                A=M
                M=0
                @GT_1_END
                0;JMP
                (GT_1_TRUE)
                @SP
                A=M
                M=-1
                (GT_1_END)
                @SP
                M=M+1
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M-D
                @LT_2_TRUE
                D;JLT
                @SP
                A=M
                M=0
                @LT_2_END
                0;JMP
                (LT_2_TRUE)
                @SP
                A=M
                M=-1
                (LT_2_END)
                @SP
                M=M+1
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                M=M&D
                @SP
                M=M+1
            
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                D=M
                
        // pop from the global stack

        @SP     
        M=M-1   
        A=M     
        D=M    

        // end of pop from the global stack
    
                M=M|D
                @SP
                M=M+1
            
                @SP
                A=M-1
                M=!M
            
    // infinite loop end
    (INFINITE_LOOP)
    @INFINITE_LOOP
    0;JMP