const fs = require('fs');

class Parser {

    fileContent = null;
    fileContentAsLines = null;
    currentLine = 0;
    currentCodeLine = 0;

    constructor(fileName) {
        this.readFile();
    }

    readFile() {
        try {
            const data = fs.readFileSync(file, 'utf8');
            this.fileContent = data;
            this.fileContentAsLines = this.fileContent.split('\n');
        } catch (err) {
            console.error(err);
        }
    }
    
    hasMoreLines() {
        return this.currentLine < this.fileContentAsLines.length;
    }

    advance() {}

    commandType() {}

    arg1() {}

    arg2() {}

}

module.exports = Parser