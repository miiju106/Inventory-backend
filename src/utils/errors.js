class InsufficientStockError extends Error {
    constructor(message = 'Insufficient stock available to complete sale') {
        super(message);
        this.name = 'InsufficientStockError';
        this.statusCode = 409; // 409 Conflict is the standard HTTP status for state/concurrency conflicts
    }
}

module.exports = { InsufficientStockError };