
// const mongoose = require('mongoose');

// const productionSchema = new mongoose.Schema({
//     image : String,
//     title: String,
//     description : String,
//     category : String,
//     brand : String,
//     price : Number,
//     salePrice : Number,
//     totalStock : Number
// },{timestamps : true})

// module.exports = mongoose.model('Product' , productionSchema);


const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema({
    image : String,
    title: String,
    description : String,
    category : String,
    brand : String,
    price : Number,
    salePrice : Number,
    totalStock : Number
},{timestamps : true});

// Safer fallback using Try/Catch to prevent the crash
let Product;
try {
    // If the model was already compiled, fetch it
    Product = mongoose.model('Product');
} catch (error) {
    // If it hasn't been compiled yet, create it fresh
    Product = mongoose.model('Product', productionSchema);
}

module.exports = Product;
