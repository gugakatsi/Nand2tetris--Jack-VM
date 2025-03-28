const fs = require('fs');

const COMMAND_TYPES = require('VM_TYPES');

class Parser {

    fileContent = null;
    fileContentAsLines = null;
    currentLine = 0;
    currentCodeLine = 0;

    currentRawCommand =  null;
    currentCommand = null;
    currentCommandComponents = null;
    currentCommandType = null;
    currentArg1 = null;
    currentArg2 = null;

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

    advance() {
        if (!this.hasMoreLines()) return null;

        // Skip empty lines or comments
        while (currentLine === '' || currentLine.startsWith('//')) {
            this.currentLine++;
            if (!this.hasMoreLines()) return null;
            currentLine = this.fileContentAsLines[this.currentLine].trim();
        }

        // Remove inline comments if any
        const commentIndex = currentLine.indexOf('//');
        if (commentIndex !== -1) {
            currentLine = currentLine.substring(0, commentIndex).trim();  // Remove comment part
        }

        // set current command
        this.currentRawCommand = currentLine;
        this.currentCommandComponentsRaw = this.currentRawCommand.split(' '); // FIXME
        this.currentLine++;
    }

    commandType() {
        if (this.currentRawCommand === null) {
            console.error('No raw command set to determine type');
            return null;
        }

        const isArithmetic = [
            'add', 
            'sub', 
            'neg', 
            'eq', 
            'gt', 
            'lt', 
            'and', 
            'or', 
            'not'
        ].indexOf(this.currentRawCommand) !== -1;

        if (this.currentRawCommand.startsWith('push')) {
            this.currentCommandType = COMMAND_TYPES.C_PUSH;
        } else if (this.currentRawCommand.startsWith('pop')) {
            this.currentCommandType = COMMAND_TYPES.C_POP; 
        } else if (isArithmetic) {
            this.currentCommandType = COMMAND_TYPES.C_ARITHMETIC;
        }

        // FIXME add support for C_LABEL, C_GOTO etc...

        return this.currentCommandType;
    }

    arg1() { // string
        if (this.currentCommandType === COMMAND_TYPES.C_RETURN) {
            console.error('Illegal call to arg1 on C_RETURN type');
            return null;
        }

        if (this.currentCommandType === COMMAND_TYPES.C_ARITHMETIC) {
            return this.currentCommandComponentsRaw[0];
        }

        if (
            this.currentCommandType === COMMAND_TYPES.C_POP || 
            this.currentCommandType === COMMAND_TYPES.C_PUSH
        ) {
            return this.currentCommandComponentsRaw[1];
        }

        // FIXME add support for GOTO etc...
    }

    arg2() { // int
        const isIllegalCall = [
            COMMAND_TYPES.C_PUSH,
            COMMAND_TYPES.C_POP,
            COMMAND_TYPES.C_FUNCTION,
            COMMAND_TYPES.C_CALL
        ].indexOf(this.commandType) === -1;

        if (isIllegalCall) {
            console.log('Error illegal arg2() call for ', this.commandType);
            return;
        }

        return this.currentCommandComponentsRaw[2];
    }

}

module.exports = Parser