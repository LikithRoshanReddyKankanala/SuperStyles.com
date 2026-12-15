import React from "react";
import { SheetContent } from "../ui/sheet";
import { Button } from "../ui/button";
import {
    updateCartQuantity,
    deleteCartItem,
    fetchCartItems,
} from "../../store/shop/cart-slice";
import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";


function UserCartWrapper({ setOpenCartSheet, cartItems}) {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleUpdateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    dispatch(
        updateCartQuantity({
            userId: user?.id,
            productId,
            quantity,
        })
    ).then((data) => {
        if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        }
      });
    };

    const handleDeleteCartItem = (productId) => {
        console.log("Deleting cart item with productId:", productId);
    dispatch(
        deleteCartItem({
            userId: user?.id,
            productId,
        })
    ).then((data) => {
        console.log("Delete cart item response:", data);
        if (data?.payload?.success) {
            dispatch(fetchCartItems(user?.id));
        }
      });
    };

    console.log("user cart Items:", cartItems);
    return (
    <SheetContent className="w-[400px] sm:w-[450px]">
        <div className="flex flex-col gap-4 h-full overflow-y-auto">
            <h2 className="text-xl font-bold">
                Your Cart
            </h2>

            {/*cart Items */}
            <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
                {cartItems && cartItems.length > 0 ? ( 
                    cartItems.map((item) => (
                        <div
                            key={item.productId}
                            className="flex items-center gap-3 border-b pb-4"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-20 h-20 object-cover rounded-md"
                            />
                            <div className="flex-1">
                                <h3 className="font-semibold">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {/* Price: ₹{item.price} */}
                                    ${item.salePrice ?? item.price}
                                </p>

                                <div className="flex items-center gap-2 mt-2">
                                    <Button
                                    onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                                    variant="outline" 
                                    size="icon" 
                                    className="w-7 h-7" >
                                        -
                                    </Button>

                                    <span>{item.quantity}</span>

                                    <Button
                                    onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                                     variant="outline" 
                                     size="icon" 
                                     className="w-7 h-7">
                                        +
                                    </Button>

                                    <Button
                                    onClick={() => handleDeleteCartItem(item.productId)}
                                    variant="outline"
                                    size="icon"
                                    className="w-7 h-7 ml-20"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))
               ) : (
                <p>
                    Your cart is Empty.
                </p>
                )}
            </div>

            { /* Checkout Button */}
            <div className="border-t pt-4 mt-4 ">
                <div className="flex justify-between text-lg font-semibold">
                    <span>Subtotal</span>
                    <span>
                        ${cartItems.reduce((total, item) => total + (item.salePrice ?? item.price) *item.quantity, 0).toFixed(2)}
                    </span>
                </div>

                <Button 
                    className="w-full mt-4 h-12 text-base font-extrabold"
                    onClick={() => navigate("/shop/checkout")}>
                    Checkout
                </Button>
            </div>
        </div>
    </SheetContent>
    );
}



export default UserCartWrapper;