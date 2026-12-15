
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function ShoppingCheckout() {
    const cartItems = useSelector((state) => state.shopCart.cartItems);
    const items = cartItems?.items || [];
    const totalAmount = items.reduce(
        (total, item) =>
            total + (item.salePrice ?? item.price) * item.quantity,
        0
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8"> 
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* shipping Address */}
                <div className="border rounded-2xl p-6">
                    <h2 className="text-xl font-bold mb-6">
                    shipping Address
                    </h2>
               
                  <div className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Full Name
                        </label>
                        <input
                           type="text"
                           className="w-full border rounded-md p-3"
                           placeholder="Enter your full name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Address
                        </label>
                        <textarea
                            className="w-full border rounded-md p-3"
                            placeholder="Enter your address"
                            rows="3"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                City
                            </label>
                            <input
                                type="text"
                                className="w-full border rounded-md p-3"
                                placeholder="City"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            pincode
                        </label>
                        <input 
                            type="text"
                            className="w-full border rounded-md p-3"
                            placeholder="Pincode"
                        />
                    </div>
                  </div>
                </div>
            

                {/* Order Summary*/}
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-bold mb-6">
                    Order Summary
                    </h2>

                  <div className="border-t pt-4">
                    <div classname="space-y-4 mb-6">
                        {items.map((item) => (
                            <div 
                               key={item.productId}
                               className="flex items-center gap-3"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-16 h-16 object-cover rounded-md"
                                />

                            <div classname="flex-1">
                                <h3 classname="font-semibold">
                                    {item.title}
                                </h3>

                                <p classname="text-sm text-gray-500">
                                    Quantity: {item.quantity}
                                </p>
                            </div>

                            <span className="font-semibold">
                                ${(item.salePrice ?? item.price) * item.quantity}
                            </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
               </div>

        </div>
    </div>

 );
}

export default ShoppingCheckout;