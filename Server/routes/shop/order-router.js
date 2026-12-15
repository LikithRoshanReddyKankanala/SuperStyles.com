const express = require("express");
const router = express.Router();
const paypal = require("../../helpers/paypal");
const Order = require("../../models/Order");
const Cart = require("../../models/Cart");

// Placeholder routes to prevent your app from crashing

router.post("/create", async (req, res) => {
  try {
    const {
      userId,
      cartId,
      cartItems,
      addressInfo,
      orderStatus,
      paymentMethod,
      paymentStatus,
    } = req.body;

    // Validate required information
    if (
      !userId ||
      !cartItems ||
      cartItems.length === 0 ||
      !addressInfo?.address
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required order information",
      });
    }

    // Calculate total on the backend
    const totalAmount = cartItems.reduce((sum, item) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      if (
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        throw new Error("Invalid cart item price or quantity");
      }

      return sum + price * quantity;
    }, 0);

    const amount = totalAmount.toFixed(2);

    // Create PayPal payment
    const create_payment_json = {
      intent: "sale",
      payer: {
        payment_method: "paypal",
      },
      redirect_urls: {
        return_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/shop/paypal-return`,
        cancel_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/shop/checkout`,
      },
      transactions: [
        {
          amount: {
            currency: "USD",
            total: amount,
          },
          description: "SuperStyles Order Payment",
        },
      ],
    };

    paypal.payment.create(
      create_payment_json,
      async (error, payment) => {
        if (error) {
          console.error("PayPal payment creation error:");
          console.error("Error message:", error.message);
          console.error("PayPal response:", error.response);
          console.error("PayPal error details:", error.response?.details);
          console.log("Mode:", process.env.PAYPAL_MODE);
          console.log("Client ID loaded:", !!process.env.PAYPAL_CLIENT_ID);
          console.log("Secret loaded:", !!process.env.PAYPAL_CLIENT_SECRET);

          return res.status(500).json({
            success: false,
            message: 
              error.response?.message || 
              error.message ||
            "Unable to create PayPal payment",
          });
        }

        try {
          const approvalURL = payment.links.find(
            (link) => link.rel === "approval_url"
          )?.href;

          if (!approvalURL) {
            return res.status(500).json({
              success: false,
              message: "PayPal approval URL not found",
            });
          }

          // Save pending order
          const newOrder = await Order.create({
            userId,
            cartId,
            cartItems,
            addressInfo,
            orderStatus: orderStatus || "pending",
            paymentMethod: paymentMethod || "paypal",
            paymentStatus: paymentStatus || "pending",
            totalAmount,
            orderDate: new Date(),
            orderUpdateDate: new Date(),
            paymentId: payment.id,
            payerId: "",
          });

          return res.status(200).json({
            success: true,
            approvalURL,
            orderId: newOrder._id,
          });
        } catch (dbError) {
          console.error("Order saving error:", dbError);
          return res.status(500).json({
            success: false,
            message: "Payment created, but order could not be saved",
          });
        }
      }
    );
  } catch (error) {
    console.error("Create order error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
});


router.post("/capture", async (req, res) => {
  console.log("Capture request received:", {
    paymentId: req.body.paymentId,
    payerId: req.body.payerId,
    orderId: req.body.orderId,
  });
  try {
    const { paymentId, payerId, orderId } = req.body;

    if (!paymentId || !payerId || !orderId) {
      return res.status(400).json({
        success: false,
        message: "Payment ID, payer ID and order ID are required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order || order.paymentId !== paymentId) {
      return res.status(404).json({
        success: false,
        message: "Order or payment not found",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(200).json({
        success: true,
        message: "Payment already completed",
        data: order,
      });
    }

    paypal.payment.execute(
      paymentId,
      { payer_id: payerId },
      async (error, payment) => {
        if (error) {
          console.error("PayPal capture error:", error.response || error);

          return res.status(500).json({
            success: false,
            message: "PayPal payment capture failed",
          });
        }

        if (payment.state !== "approved") {
          return res.status(400).json({
            success: false,
            message: "PayPal payment was not approved",
          });
        }

        try {
          order.paymentStatus = "paid";
          order.orderStatus = "confirmed";
          order.payerId = payerId;
          order.orderUpdateDate = new Date();

          await order.save();

          // Clear the customer's cart after successful payment
          if (order.cartId) {
            await Cart.findByIdAndDelete(order.cartId);
          }

          return res.status(200).json({
            success: true,
            message: "Payment completed successfully",
            data: order,
          });
        } catch (dbError) {
          console.error("Order update error:", dbError);

          return res.status(500).json({
            success: false,
            message: "Payment completed but order update failed",
          });
        }
      }
    );
  } catch (error) {
    console.error("Capture route error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to capture payment",
    });
  }
});


router.get("/list/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const orderList = await Order.find({ userId }).sort({
      orderDate: -1,
    });

    res.status(200).json({
      success: true,
      data: orderList,
    });
  } catch (error) {
    console.error("Fetch user orders error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch orders",
    });
  }
});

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

module.exports = router;

