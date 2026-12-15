
const Order = require("../../models/Order");
const Product = require("../../models/Product");
const User = require("../../models/User");

const getDashboardStats = async (req, res) => {
    try {
        const [
            totalOrders,
            totalProducts,
            totalCustomers,
            paidOrders,
            lowStockProducts,
            outOfStockProducts,
        ] = await Promise.all([
            Order.countDocuments(),
            Product.countDocuments(),
            User.countDocuments({ role: "user" }),
            Order.aggregate([
                { $match: { paymentStatus: "paid" } },
                {
                    $group: {
                        _id: null,
                        totalRevenue: { $sum: "$totalAmount" },
                    },
                },
            ]),
            Product.countDocuments({
                totalStock: { $gt: 0, $lte: 5 },
            }),
            Product.countDocuments({
                totalStock: 0,
            }),
        ]);

        return res.status(200).json({
            success: true,
            data: {
                totalRevenue: paidOrders[0]?.totalRevenue || 0,
                totalOrders,
                totalProducts,
                totalCustomers,
                lowStockProducts,
                outOfStockProducts,
            },
        });
    } catch (error) {
        console.error("Dashboard stats error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics",
        });
    }
};


const getYearlySalesStats = async (req, res) => {
    try {
        const yearlyStats = await Order.aggregate([
            {
                $match: {
                    paymentStatus: "paid",
                    orderDate: { $type: "date" },
                },
            },
            {
                $group: {
                    _id: { $year: "$orderDate" },
                    totalSales: { $sum: 1 },
                    totalRevenue: { $sum: "$totalAmount" },
                },
            },
            {
                $sort: { _id: 1 },
            },
            {
                $project: {
                    _id: 0,
                    year: "$_id",
                    totalSales: 1,
                    totalRevenue: 1,
                },
            },
        ]);

        return res.status(200).json({
            success: true,
            data: yearlyStats,
        });
    } catch (error) {
        console.error("Yearly sales stats error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch yearly sales statistics",
        });
    }
};


const getProductAnalytics = async (req, res) => {
    try {
        const productAnalytics = await Order.aggregate([
            {
                $match: {
                    paymentStatus: "paid",
                },
            },
            {
                $unwind: "$cartItems",
            },
            {
                $group: {
                    _id: "$cartItems.productId",
                    productName: { $first: "$cartItems.title" },
                    totalQuantitySold: {
                        $sum: "$cartItems.quantity",
                    },
                    totalRevenue: {
                        $sum: {
                            $multiply: [
                                { $toDouble: "$cartItems.price" },
                                "$cartItems.quantity",
                            ],
                        },
                    },
                },
            },
            {
                $sort: {
                    totalQuantitySold: -1,
                },
            },
            {
                $limit: 10,
            },
            {
                $project: {
                    _id: 0,
                    productId: "$_id",
                    productName: 1,
                    totalQuantitySold: 1,
                    totalRevenue: 1,
                },
            },
        ]);

        return res.status(200).json({
            success: true,
            data: productAnalytics,
        });
    } catch (error) {
        console.error("Product analytics error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch product analytics",
        });
    }
};



module.exports = { getDashboardStats, getYearlySalesStats, getProductAnalytics };
