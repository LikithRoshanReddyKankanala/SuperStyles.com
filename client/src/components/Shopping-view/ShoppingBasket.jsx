import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteCartItem, updateCartQuantity } from "@/store/shop/cart-slice";
import { toast } from "sonner";
import { Trash } from "lucide-react";

function ShoppingBasket({ cartItems, setOpenCartSheet }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // Calculates the final total amount for items in the cart
  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  function handleUpdateQuantity(getCartItem, typeOfAction) {
    let newQuantity = getCartItem.quantity;
    if (typeOfAction === "plus") {
      newQuantity += 1;
    } else {
      newQuantity -= 1;
    }

    if (newQuantity < 1) return;

    dispatch(
      updateCartQuantity({
        userId: user?.id,
        productId: getCartItem?.productId,
        quantity: newQuantity,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        toast.success("Cart quantity updated successfully!");
      }
    });
  }

  function handleDeleteItem(getCartItem) {
    dispatch(
      deleteCartItem({ userId: user?.id, productId: getCartItem?.productId })
    ).then((data) => {
      if (data?.payload?.success) {
        toast.success("Item removed from cart");
      }
    });
  }

  return (
    <SheetContent className="sm:max-w-md overflow-y-auto">
      <SheetHeader>
        <SheetTitle className="font-extrabold text-xl">Your Cart</SheetTitle>
      </SheetHeader>
      
      <div className="mt-8 space-y-4">
        {cartItems && cartItems.length > 0 ? (
          cartItems.map((item) => (
            <div key={item?.productId} className="flex items-center justify-between border-b pb-4 gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={item?.image}
                  alt={item?.title}
                  className="w-16 h-16 object-cover rounded bg-gray-100"
                />
                <div>
                  <h3 className="font-bold text-sm text-gray-900">{item?.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-full"
                      onClick={() => handleUpdateQuantity(item, "minus")}
                    >
                      -
                    </Button>
                    <span className="font-semibold text-sm">{item?.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-full"
                      onClick={() => handleUpdateQuantity(item, "plus")}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-2">
                <p className="font-bold text-sm">
                  ${((item?.salePrice > 0 ? item?.salePrice : item?.price) * item?.quantity).toFixed(2)}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  onClick={() => handleDeleteItem(item)}
                >
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 font-medium">Your basket is currently empty.</p>
          </div>
        )}
      </div>

      <div className="mt-8 space-y-4">
        <div className="flex justify-between font-extrabold text-lg text-gray-900 border-t pt-4">
          <span>Total Amount</span>
          <span>${totalCartAmount.toFixed(2)}</span>
        </div>
        <Button
          onClick={() => {
            navigate("/shop/checkout");
            setOpenCartSheet(false);
          }}
          className="w-full py-6 mt-4 text-base font-bold bg-black text-white hover:bg-gray-800"
          disabled={!cartItems || cartItems.length === 0}
        >
          Proceed to Checkout
        </Button>
      </div>
    </SheetContent>
  );
}

export default ShoppingBasket;
