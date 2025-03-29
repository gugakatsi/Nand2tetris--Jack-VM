const fs = require('fs');
const path = require('path');
const Parser = require('../Parser'); // Adjust path based on test setup
const COMMAND_TYPES = require('../VM_TYPES');

describe('Parser Tests', () => {
    let testFileName = 'test.vm';
    let testFilePath = path.join(__dirname, testFileName);

    beforeAll(() => {
        // Create a sample VM file for testing
        const testContent = `
            // This is a comment
            push constant 7
            push constant 8
            add
            pop local 0
            sub
            // Inline comment after a command
            push argument 1 // Push argument value
            eq
        `;
        fs.writeFileSync(testFilePath, testContent);
    });

    afterAll(() => {
        // Cleanup test file
        fs.unlinkSync(testFilePath);
    });

    test('should correctly parse arithmetic commands', () => {
        const parser = new Parser(testFilePath);

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_PUSH);
        expect(parser.arg1()).toBe('constant');
        expect(parser.arg2()).toBe(7);

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_PUSH);
        expect(parser.arg1()).toBe('constant');
        expect(parser.arg2()).toBe(8);

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_ARITHMETIC);
        expect(parser.arg1()).toBe('add'); // Arithmetic command itself is arg1

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_POP);
        expect(parser.arg1()).toBe('local');
        expect(parser.arg2()).toBe(0);

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_ARITHMETIC);
        expect(parser.arg1()).toBe('sub');

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_PUSH);
        expect(parser.arg1()).toBe('argument');
        expect(parser.arg2()).toBe(1);

        parser.advance();
        expect(parser.commandType()).toBe(COMMAND_TYPES.C_ARITHMETIC);
        expect(parser.arg1()).toBe('eq');
    });

    test('should skip comments and empty lines', () => {
        const parser = new Parser(testFilePath);
        let commandCount = 0;

        while (parser.hasMoreLines()) {
            parser.advance();
            if (parser.currentRawCommand) {
                commandCount++;
            }
        }

        expect(commandCount).toBe(7); // Only 7 valid commands in test file
    });
});
