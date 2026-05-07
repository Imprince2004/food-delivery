const mongoose = require('mongoose');
const RestaurantSchema = new mongoose.Schema({
    name: String,
    cuisine: String,
    items: [
        {
            name: String,
            price: Number
        }
    ]
});
module.exports = mongoose.model('Restaurant', RestaurantSchema);