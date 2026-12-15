
// 1. Fixed: Added missing imports for Cloudinary utility and Product schema model
const { imageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/Product");

const handleImageUpload = async(req,res) => {
    try {

        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const url = "data:" +req.file.mimetype + ";base64," + b64;
        const result = await imageUploadUtil(url);

        res.json({
            success : true,
            result
        });
    }

 catch (error) {
  console.log(error);
  res.status(500).json({
        success: false,
        message: "Error occurred during image upload",
    });
 }
};

//add a new product

const addProduct = async (req, res) => {
    try {

        const {
            image, 
            title, 
            description, 
            category, 
            brand,
            price, 
            salePrice, 
            totalStock,

        } = req.body;

        const newlyCreatedProduct = new Product({
            image, 
            title, 
            description, 
            category, 
            brand,
            price, 
            salePrice, 
            totalStock,
        })

        await newlyCreatedProduct.save();
         res.status(201).json({
            success: true,
            data : newlyCreatedProduct
         });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred while adding product",
        });
    }
};


//fetch all products

const fetchAllProducts = async (req, res) => {
    try {

        const listOfProducts = await Product.find({});
        res.status(200).json({
            success : true,
            data : listOfProducts,
        })
     } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred while fetching products",
        });
    }
};

//edit a product
const editProduct = async (req, res) => {
    try {

        const {id} = req.params;
         const {
            image, 
            title, 
            description, 
            category, 
            brand,
            price, 
            salePrice, 
            totalStock,
        } = req.body;

const findProduct = await Product .findById(id);
        if (!findProduct)
            return res.status(404).json({
               success: false,
               message: "Product not found",
            });

           findProduct.title = title || findProduct.title;
           findProduct.description = description || findProduct.description;
           findProduct.category = category || findProduct.category;
           findProduct.price = price === "" ? 0 : price || findProduct.price ;
           findProduct.image = image || findProduct.image;
           findProduct.brand = brand || findProduct.brand;
           findProduct.salePrice = salePrice === "" ? 0 : salePrice || findProduct.salePrice;
           findProduct.totalStock = 
               totalStock === ""  || totalStock === undefined
                ? findProduct.totalStock
                : totalStock;

           await findProduct.save();
           res.status(200).json({
            success: true,
            data: findProduct,
           });

   } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred while editing product",
        });
    }
};

//delete a product

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        // Fixed: Swapped lowercase 'product.findByIdAndDelete' string tracker to use compiled Mongoose 'Product' model
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
               success: false,
               message: "Product not found",
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred while deleting product",
        });
    }
};

module.exports = {handleImageUpload, addProduct, fetchAllProducts, editProduct, deleteProduct}

