const fs = require('fs');
const path = require('path');
const Parser = require('./Parser');
const CodeWriter = require('./CodeWriter');

class VMTranslator {
    constructor(inputPath) {
        this.inputPath = inputPath;
        const stats = fs.statSync(inputPath);

        // Determine .asm output name
        if (stats.isDirectory()) {
            const folderName = path.basename(inputPath);
            this.outputFileName = path.join(inputPath, `${folderName}.asm`);
            this.vmFiles = fs.readdirSync(inputPath)
                .filter(file => file.endsWith('.vm'))
                .map(file => path.join(inputPath, file));
        } else if (stats.isFile() && inputPath.endsWith('.vm')) {
            this.outputFileName = inputPath.replace('.vm', '.asm');
            this.vmFiles = [inputPath];
        } else {
            throw new Error('Invalid input. Provide a .vm file or a folder containing .vm files.');
        }

        this.codeWriter = new CodeWriter(this.outputFileName);
    }

    translate() {
        for (const file of this.vmFiles) {
            const fileName = path.basename(file, '.vm');
            this.codeWriter.setFileName(fileName);

            const parser = new Parser(file);

            while (parser.hasMoreLines()) {
                parser.advance();
                const commandType = parser.commandType();
                if (commandType === null) continue;

                switch (commandType) {
                    case 'C_ARITHMETIC':
                        this.codeWriter.writeArithmetic(parser.arg1());
                        break;
                    case 'C_PUSH':
                    case 'C_POP':
                        this.codeWriter.writePushPop(commandType, parser.arg1(), parser.arg2());
                        break;
                    case 'C_LABEL':
                        this.codeWriter.writeLabel(parser.arg1());
                        break;
                    case 'C_GOTO':
                        this.codeWriter.writeGoto(parser.arg1());
                        break;
                    case 'C_IF':
                        this.codeWriter.writeIf(parser.arg1());
                        break;
                    case 'C_FUNCTION':
                        this.codeWriter.writeFunction(parser.arg1(), parser.arg2());
                        break;
                    case 'C_CALL':
                        this.codeWriter.writeCall(parser.arg1(), parser.arg2());
                        break;
                    case 'C_RETURN':
                        this.codeWriter.writeReturn();
                        break;
                }
            }
        }

        this.codeWriter.close();
        console.log(`Translation complete: ${this.outputFileName}`);
    }

    getOutputFileName() {
        const nameWithoutExtension = path.basename(this.inputFileName, '.vm');
        return {
            ext: `${nameWithoutExtension}.asm`,
            name: nameWithoutExtension,
        };
    }
}

// Entry point
const inputPath = process.argv[2];
if (!inputPath) {
    console.error("Usage: node VMTranslator.js <inputfile.vm | inputfolder>");
    process.exit(1);
}

try {
    const translator = new VMTranslator(inputPath);
    translator.translate();
} catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
}
