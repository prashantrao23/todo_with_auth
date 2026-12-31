const mongoose = require('mongoose');
const user = require('./user');

const ProductSchema = new mongoose.Schema({
    name: { type: String },
    description: { type: String },
    price: { type: String },
    image: { type: String },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
});

module.exports = mongoose.model('Product', ProductSchema);