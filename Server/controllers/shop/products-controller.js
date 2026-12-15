const Product = require('../../models/product');

const getFilterProducts = async(req,res)=> {
    try {

        // const products = await Product.find({filter});
        // res.status(200).json({
        //     success : true,
        //     data : products,
        // }); 
        const { category,brand, priceRange, sortBy, searchQuery } = req.query;

        let filter = {};

        if (category) {
            filter.category = {
                $in: category.split(','),
            };
        }

        //brand filter
        if(brand){
            filter.brand = {
                $in : brand.split(',')
            };
        }

        //price filter
        if (priceRange) {
            const [minPrice, maxPrice] = priceRange.split('-').map(Number);
            filter.price = {
                $gte: minPrice,
                $lte: maxPrice,
            };
        }

        // get products
        let products = await Product.find(filter);

        //sorting
        if (sortBy ==  "price-lowtohigh") {
            products = products.sort((a, b) => a.price - b.price);
        } else if (sortBy == "price-hightolow") {
            products = products.sort((a, b) => b.price - a.price);
        } else if (sortBy == "title-atoz") {
            products = products.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy == "title-ztoa") {
            products = products.sort((a, b) => b.title.localeCompare(a.title));
        }
        
        res.status(200).json({
            success: true,
            data: products,
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "some error occured",
        });

        res.status(200).json({
            success : true,
            data : products
        }); 

    }
};

const getProductDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "product not found",
            });
        }

        // Adjust this finding logic if needed based on your project
        res.status(200).json({
            success: true,
            data: product,
            message: "Product details route placeholder"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error occurred"
        });
    }
};

module.exports = { getFilterProducts, getProductDetails};