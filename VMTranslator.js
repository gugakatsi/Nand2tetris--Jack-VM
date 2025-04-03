const path = require('path');

const Parser = require('./Parser');
const CodeWriter = require('./CodeWriter');

class VMTranslator {
    inputFileName;
    outputFileName;
    parser;
    codeWriter;

    constructor(inputFileName) {
        this.inputFileName = inputFileName;
        const { ext, name } = this.getOutputFileName();
        this.outputFileName = ext;

        this.parser = new Parser(inputFileName);
        this.codeWriter = new CodeWriter(this.outputFileName, name);
    }

    translate() {
        while (this.parser.hasMoreLines()) {
            this.parser.advance(); // Move to next line

            const commandType = this.parser.commandType();

            if (commandType === null) continue; // Skip invalid lines

            if (commandType === 'C_ARITHMETIC') {
                this.codeWriter.writeArithmetic(this.parser.arg1());
            } else if (commandType === 'C_PUSH' || commandType === 'C_POP') {
                this.codeWriter.writePushPop(commandType, this.parser.arg1(), this.parser.arg2());
            } else if (commandType === 'C_GOTO') {
                this.codeWriter.writeGoto(this.parser.arg1());
            } else if (commandType === 'C_IF') {    
                this.codeWriter.writeIf(this.parser.arg1());
            } else if (commandType === 'C_LABEL') {
                this.codeWriter.writeLabel(this.parser.arg1());
            } else if (commandType === 'C_FUNCTION') {
                this.codeWriter.writeFunction(this.parser.arg1(), this.parser.arg2());
            } else if (commandType === 'C_RETURN') {
                this.codeWriter.writeReturn();
            } else if (commandType === 'C_CALL') {
                this.codeWriter.writeCall(this.parser.arg1(), this.parser.arg2());
            }
            
            // TODO: Add handling for function calls, labels, and branching
        }

        this.codeWriter.close(); // Finalize output
    }

    getOutputFileName() {
        const nameWithoutExtension = path.basename(this.inputFileName, '.vm');
        return {
            ext: `${nameWithoutExtension}.asm`,
            name: nameWithoutExtension,
        };
    }
}

const fileName = process.argv[2];
if (!fileName) {
    console.error("Usage: node VMTranslator.js <inputfile.vm>");
    process.exit(1);
}

const translator = new VMTranslator(fileName);
translator.translate();
console.log(`Translation complete: ${translator.outputFileName}`);
