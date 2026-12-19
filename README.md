
# Hack VM Translator

A translator for the Hack stack-based virtual machine, implemented from scratch in JavaScript as part of my exploration of computer architecture, virtual machines, and programming language implementation through Nand2Tetris.

The translator converts VM instructions into Hack assembly language without external runtime dependencies.

## Features

- Stack-based arithmetic and logical operations
- Push and pop instruction translation
- Memory segment addressing
- Static variable namespacing
- Conditional and unconditional branching
- Function declarations
- Local variable initialization
- Function call translation
- Stack frame construction and restoration
- Return address management
- Function return translation
- Single-file and directory translation
- Assembly code generation
- Jest unit tests

## Architecture

| Module | Responsibility |
|---|---|
| `VMTranslator.js` | Command-line interface and translation orchestration |
| `Parser.js` | VM instruction parsing and classification |
| `CodeWriter.js` | Translation dispatch and code generation state |
| `HackAsmRoutines.js` | Hack assembly generation routines |
| `VM_TYPES.js` | VM instruction definitions |

## Translation Pipeline

```text
Hack VM Instructions
         |
         v
       Parser
         |
         v
     CodeWriter
         |
         v
   Assembly Routines
         |
         v
    Hack Assembly
```

## Usage

Requires Node.js.

Translate a single VM file:

```bash
node VMTranslator.js SimpleAdd.vm
```

Translate all VM files in a directory:

```bash
node VMTranslator.js FunctionCalls/StaticsTest
```

The generated assembly file is written alongside the input file or inside the input directory.

## Example

VM input:

```text
push constant 7
push constant 8
add
```

The translator generates Hack assembly instructions that push both constants onto the stack, perform the addition, and store the result on the stack.

## Function Calling Convention

The translator implements function calls through explicit stack frame construction.

Each function call preserves the caller's return address and memory segment pointers, establishes a new argument and local variable environment, and transfers control to the target function.

Function returns restore the caller's execution context and place the return value on the caller's stack.

## Testing

Install development dependencies:

```bash
npm install
```

Run the Jest test suite:

```bash
npx jest --runInBand
```

The repository also includes Nand2Tetris example programs for memory access, program flow, function calls, and recursive execution.

## Related Projects

This project forms part of a larger exploration of the Nand2Tetris computing platform:

- Jack Tetris — a game written in Jack
- Jack Compiler — Jack to VM instruction translation
- Hack VM Translator — VM to assembly translation
- Hacksambler — assembly to binary machine code translation

## Project Goals

- Understand stack-based virtual machines.
- Explore memory segments and indirect addressing.
- Implement function calling conventions.
- Understand stack frames and recursive execution.
- Translate virtual machine instructions into CPU instructions.
- Explore the relationship between compilers, virtual machines, assemblers, and computer hardware.

## Project Status

This is an educational implementation.

The core translation pipeline and function calling convention are implemented. Bootstrap initialization, function-scoped labels, temp segment addressing, input validation, and comprehensive regression testing remain areas for improvement.
