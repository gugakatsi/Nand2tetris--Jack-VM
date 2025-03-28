const path = require('path');

const Parser = require('./Parser')
const CodeWriter = require('./CodeWriter')

class VMTranslator {
    inputFileName 
    outputFileName
    parser
    codeWriter

    constructor(inputFileName) {
        this.inputFileName = inputFileName;
        this.outputFileName = this.getOutputFileName()

        this.parser = new Parser(inputFileName);
        this.codeWriter = new CodeWriter(this.outputFileName)
    }

    translate() {
        while (this.parser.hasMoreLines()) {
            // Process: parse and codewrite
            
            // Advance
            this.parser.advance()
        }
    }

    getOutputFileName() {
        const nameWithoutExtension = path.basename(this.inputFileName, '.vm');
        const hackFile = `${nameWithoutExtension}.asm`;
        return hackFile;
    }

}

const fileName = process.argv[2];
const translator = new VMTranslator(fileName);
translator.translate();
