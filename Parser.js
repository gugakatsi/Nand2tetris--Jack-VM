const fs = require('fs');
const COMMAND_TYPES = require('./VM_TYPES');

class Parser {
    constructor(fileName) {
        this.fileContent = fs.readFileSync(fileName, 'utf8');
        this.fileContentAsLines = this.fileContent.split('\n').map(line => line.trim()).filter(line => line !== '');
        this.currentLine = 0;
        this.currentCommand = null;
        this.currentCommandType = null;
    }

    hasMoreLines() {
        return this.currentLine < this.fileContentAsLines.length && this.fileContentAsLines[this.currentLine].trim() !== '';
    }
    
    advance() {
        while (this.hasMoreLines()) {
            let line = this.fileContentAsLines[this.currentLine].trim();
            
            // Skip empty lines and comments
            if (line === '' || line.startsWith('//')) {
                this.currentLine++;
                continue;
            }

            // Remove inline comments
            const commentIndex = line.indexOf('//');
            if (commentIndex !== -1) {
                line = line.substring(0, commentIndex).trim();
            }

            // Process command
            this.currentCommand = line;
            this.currentCommandComponents = this.currentCommand.split(/\s+/); // Handle multiple spaces correctly
            this.currentCommandType = this.commandType();
            this.currentLine++;
            return;
        }
    }

    commandType() {
        if (!this.currentCommand) return null;

        const command = this.currentCommandComponents[0];

        if (['add', 'sub', 'neg', 'eq', 'gt', 'lt', 'and', 'or', 'not'].includes(command)) {
            return COMMAND_TYPES.C_ARITHMETIC;
        }
        if (command === 'push') return COMMAND_TYPES.C_PUSH;
        if (command === 'pop') return COMMAND_TYPES.C_POP;
        if (command === 'label') return COMMAND_TYPES.C_LABEL;
        if (command === 'goto') return COMMAND_TYPES.C_GOTO;
        if (command === 'if-goto') return COMMAND_TYPES.C_IF;
        if (command === 'function') return COMMAND_TYPES.C_FUNCTION;
        if (command === 'call') return COMMAND_TYPES.C_CALL;
        if (command === 'return') return COMMAND_TYPES.C_RETURN;

        console.error(`Unknown command type: ${command}`);
        return null;
    }

    arg1() {
        if (this.currentCommandType === COMMAND_TYPES.C_RETURN) {
            console.error('Illegal call to arg1() on C_RETURN type');
            return null;
        }
        return this.currentCommandType === COMMAND_TYPES.C_ARITHMETIC
            ? this.currentCommandComponents[0]
            : this.currentCommandComponents[1];
    }

    arg2() {
        if (![COMMAND_TYPES.C_PUSH, COMMAND_TYPES.C_POP, COMMAND_TYPES.C_FUNCTION, COMMAND_TYPES.C_CALL].includes(this.currentCommandType)) {
            console.error(`Illegal call to arg2() on ${this.currentCommandType}`);
            return null;
        }
        return parseInt(this.currentCommandComponents[2], 10);
    }
}

module.exports = Parser;
