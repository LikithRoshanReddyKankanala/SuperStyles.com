
// const express = require("express");
const Express = require("express");
const Order = require("../../models/Order");

const {
  createOrder,
  getAllOrdersByUser,
  getOrderDetails,
  capturePayment,
} = require("../../controllers/shop/order-controller");

const router = Express.Router();

router.post("/create", createOrder);
router.post("/capture", capturePayment);
router.get("/list/:userId", getAllOrdersByUser);
router.get("/details/:id", getOrderDetails);
// Fetch all orders for admin
router.get("/list", async (req, res) => {
  try {
    const orderList = await Order.find({}).sort({
      orderDate: -1,
    });

    return res.status(200).json({
      success: true,
      data: orderList,
    });
  } catch (error) {
    console.error("Fetch admin orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch all orders",
    });
  }
});

// Update order status from admin panel
router.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;

    if (!orderStatus) {
      return res.status(400).json({
        success: false,
        message: "Order status is required",
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      {
        orderStatus,
        orderUpdateDate: new Date(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Notify connected dashboard clients
    const io = req.app.get("io");

    if (io) {
      io.emit("orderUpdated", {
      orderId: updatedOrder._id,
      orderStatus: updatedOrder.orderStatus,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update order status",
    });
  }
});

module.exports = router;