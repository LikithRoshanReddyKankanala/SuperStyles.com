import Address from "@/components/shopping-view/address";
import img from "../../assets/account.jpg";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createNewOrder } from "@/store/shop/order-slice";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  // const { approvalURL } = useSelector((state) => state.shoppingOrder);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymemntStart] = useState(false);
  const dispatch = useDispatch();
  // const { toast } = useToast();

  console.log(currentSelectedAddress, "cartItems");

  const totalCartAmount =
    cartItems && cartItems.items && cartItems.items.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  async function handleInitiatePaypalPayment() {
    console.log("Checkout button clicked");
    console.log("Cart items:", cartItems);
    console.log("Selected address:", currentSelectedAddress);
    console.log("User:", user);
    if (!cartItems?.items || cartItems.items.length === 0) {
      // toast({
      //   title: "Your cart is empty. Please add items to proceed",
      //   variant: "destructive",
      // });
      toast.error("Your cart is Empty. Please add items to proceed");

      return;
    }
    if (currentSelectedAddress === null) {
      // toast({
      //   title: "Please select one address to proceed.",
      //   variant: "destructive",
      // });
      toast.error("please select one address to proceed.");

      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price:
          singleCartItem?.salePrice > 0
            ? singleCartItem?.salePrice
            : singleCartItem?.price,
        quantity: singleCartItem?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phone: currentSelectedAddress?.phone,
        notes: currentSelectedAddress?.notes,
      },
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",
      totalAmount: totalCartAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };

    // dispatch(createNewOrder(orderData)).then((data) => {
    //   console.log(data, "sangam");
    //   if (data?.payload?.success) {
    //     setIsPaymemntStart(true);
    //   } else {
    //     setIsPaymemntStart(false);
    //   }
    // });

  // if (approvalURL) {
  //   window.location.href = approvalURL;

  setIsPaymemntStart(true);

try {
  const response = await dispatch(createNewOrder(orderData)).unwrap();

  console.log("PayPal order response:", response);

  if (!response?.success || !response?.approvalURL) {
    throw new Error(
      response?.message || "PayPal approval URL was not returned"
    );
  }

  window.location.href = response.approvalURL;
} catch (error) {
  console.error("PayPal checkout error:", error);
  toast.error(error?.message || "Unable to initiate PayPal payment");
  setIsPaymemntStart(false);
}

}

return (
    <div className="flex flex-col">
      <div className="relative h-[300px] w-full overflow-hidden">
        <img src={img} className="h-full w-full object-cover object-center" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
        <Address
          selectedId={currentSelectedAddress}
          setCurrentSelectedAddress={setCurrentSelectedAddress}
        />
        <div className="flex flex-col gap-4">
          {cartItems && cartItems.items && cartItems.items.length > 0
            ? cartItems.items.map((item) => (
                <UserCartItemsContent 
                        key={item.productId}
                        cartItem={item} />
              ))
            : null}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${totalCartAmount}</span>
            </div>
          </div>
          <div className="mt-4 w-full">
            <Button 
              onClick={handleInitiatePaypalPayment}
              disabled={isPaymentStart}
              className="w-full"
            >
              {isPaymentStart
                ? "Processing Paypal Payment..."
                : "Checkout with Paypal"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;