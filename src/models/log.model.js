export class Log {
    constructor(action, details, isError = false) {
        this.action = action;
        this.level = isError ? 'ERROR' : 'INFO';
        this.details = details; // Aquí irá el objeto con info extra
        this.timestamp = new Date();
    }
}
