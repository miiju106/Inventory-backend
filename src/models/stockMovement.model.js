const mongoose = require('mongoose');

const stockMovementSchema = new mongoose.Schema(
    {
        itemId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Inventory',
            required: true,
            index: true,
        },
        type: {
            type: String,
            enum: ['INITIAL_ADD', 'BULK_IMPORT', 'SALE', 'ADJUSTMENT'],
            required: true,
        },
        delta: {
            type: Number, // Negative for sales (e.g., -1), positive for restocks
            required: true,
        },
        previousStock: {
            type: Number,
            required: true,
        },
        newStock: {
            type: Number,
            required: true,
        },
        referenceNote: {
            type: String,
            default: '',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('StockMovement', stockMovementSchema);