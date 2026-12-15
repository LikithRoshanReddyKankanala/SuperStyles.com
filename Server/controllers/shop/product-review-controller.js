const Product = require("../../models/product");
// If you have a Review model, uncomment the line below:
// const ProductReview = require("../../models/Review"); 

const addProductReview = async (req, res) => {
  try {
    const { productId, userId, userName, reviewMessage, reviewValue } = req.body;

    // Baseline validation check
    if (!productId || !userId || !reviewMessage || !reviewValue) {
      return res.status(400).json({
        success: false,
        message: "Invalid data provided!",
      });
    }

    res.status(201).json({
      success: true,
      message: "Review added successfully placeholder!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "An error occurred",
    });
  }
};

const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    res.status(200).json({
      success: true,
      data: [],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "An error occurred",
    });
  }
};

module.exports = { addProductReview, getProductReviews };
