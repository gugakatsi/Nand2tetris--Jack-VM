const CodeWriter = require('../CodeWriter');
const fs = require('fs');
const path = require('path');

const OUTPUT_FILE = path.join(__dirname, 'mock.asm');

let codeWriter;
beforeEach(() => {
    codeWriter = new CodeWriter(OUTPUT_FILE);
});

afterAll(() => {
    if (fs.existsSync(OUTPUT_FILE)) {
        fs.unlinkSync(OUTPUT_FILE);
    }
});

describe('CodeWriter Module', () => {
    // test('should correctly translate arithmetic commands', () => {
    //     const commands = ['add', 'sub', 'neg', 'eq', 'gt', 'lt', 'and', 'or', 'not'];
        
    //     commands.forEach(cmd => {
    //         codeWriter.writeArithmetic(cmd);
    //     });

    //     codeWriter.close();
    //     const output = fs.readFileSync(OUTPUT_FILE, 'utf8');

    //     expect(output).toContain('D=D+M'); // add
    //     expect(output).toContain('D=M-D'); // sub
    //     expect(output).toContain('M=-M'); // neg
    //     expect(output).toContain('JEQ'); // eq
    //     expect(output).toContain('JGT'); // gt
    //     expect(output).toContain('JLT'); // lt
    //     expect(output).toContain('D=D&M'); // and
    //     expect(output).toContain('D=D|M'); // or
    //     expect(output).toContain('M=!M'); // not
    // });

    test('should correctly translate push commands', () => {
        codeWriter.writePushPop('C_PUSH', 'constant', 7);
        codeWriter.writePushPop('C_PUSH', 'local', 2);

        codeWriter.close();
        const output = fs.readFileSync(OUTPUT_FILE, 'utf8');

        console.log('out', output);

        expect(output).toContain('@7'); // Loading constant value
        expect(output).toContain('D=A'); // Pushing constant
        expect(output).toContain('@LCL'); // Accessing local segment
        expect(output).toContain('D=M'); // Getting local value
    });

    // test('should correctly translate pop commands', () => {
    //     codeWriter.writePushPop('C_POP', 'local', 3);
    //     codeWriter.writePushPop('C_POP', 'argument', 2);

    //     codeWriter.close();
    //     const output = fs.readFileSync(OUTPUT_FILE, 'utf8');

    //     expect(output).toContain('@LCL');
    //     expect(output).toContain('@ARG');
    //     expect(output).toContain('M=D'); // Storing the value
    // });
});
