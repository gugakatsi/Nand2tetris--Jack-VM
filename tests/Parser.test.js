const fs = require('fs');
const path = require('path');
const Parser = require('./Parser');
const COMMAND_TYPES = require('VM_TYPES');

const MOCK_VM_FILE = path.join(__dirname, 'mock.vm');

// Create a sample VM file before tests run
beforeAll(() => {
    const mockContent = `
// This is a comment
push constant 7  
push constant 8 // Inline comment
add
pop local 0
label LOOP
goto LOOP
if-goto END
function SimpleFunction 2
call AnotherFunction 3
return
    `;
    fs.writeFileSync(MOCK_VM_FILE, mockContent);
});

// Clean up mock file after tests
afterAll(() => {
    fs.unlinkSync(MOCK_VM_FILE);
});

describe('Parser Module', () => {
    let parser;

    beforeEach(() => {
        parser = new Parser(MOCK_VM_FILE);
    });

    test('should correctly identify command types', () => {
        const expectedCommands = [
            COMMAND_TYPES.C_PUSH,
            COMMAND_TYPES.C_PUSH,
            COMMAND_TYPES.C_ARITHMETIC,
            COMMAND_TYPES.C_POP,
            COMMAND_TYPES.C_LABEL,
            COMMAND_TYPES.C_GOTO,
            COMMAND_TYPES.C_IF,
            COMMAND_TYPES.C_FUNCTION,
            COMMAND_TYPES.C_CALL,
            COMMAND_TYPES.C_RETURN
        ];

        let index = 0;
        while (parser.hasMoreLines()) {
            parser.advance();
            expect(parser.commandType()).toBe(expectedCommands[index]);
            index++;
        }
    });

    test('should correctly parse arg1 for different commands', () => {
        const expectedArg1 = [
            'constant', 'constant', 'add', 'local', 'LOOP', 'LOOP', 'END', 'SimpleFunction', 'AnotherFunction', null
        ];

        let index = 0;
        while (parser.hasMoreLines()) {
            parser.advance();
            expect(parser.arg1()).toBe(expectedArg1[index]);
            index++;
        }
    });

    test('should correctly parse arg2 where applicable', () => {
        const expectedArg2 = [7, 8, null, 0, null, null, null, 2, 3, null];

        let index = 0;
        while (parser.hasMoreLines()) {
            parser.advance();
            expect(parser.arg2()).toBe(expectedArg2[index]);
            index++;
        }
    });

    test('should handle illegal arg1() calls for C_RETURN', () => {
        while (parser.hasMoreLines()) {
            parser.advance();
        }
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_RETURN);
        expect(parser.arg1()).toBeNull();
    });

    test('should handle illegal arg2() calls for non-PUSH/POP/FUNCTION/CALL commands', () => {
        parser.advance(); // push constant 7 (valid)
        expect(parser.arg2()).toBe(7);

        parser.advance(); // push constant 8 (valid)
        expect(parser.arg2()).toBe(8);

        parser.advance(); // add (invalid for arg2)
        expect(parser.arg2()).toBeNull();
    });
});
