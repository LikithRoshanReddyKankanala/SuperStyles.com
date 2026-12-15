import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter} from "../ui/card";
import { brandOptionsMap, categoryOptionsMap } from "@/config";

function ShoppingProductTile({
    product,
    handleGetProductDetails,
    handleAddToCart,
}) {
    return (
        <Card className="w-full max-w-sm mx-auto">
        {/* Product Image */}
            <div 
            onClick={() => handleGetProductDetails(product?._id)}
            className="cursor-pointer"
            >
            <div className="relative">
                <img
                src={product?.image}
                alt={product?.title}
                className="w-full h-[300px] object-fill rounded-t-lg"
                />
                {product?.totalStock === 0 ? (
                    <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                        Out Of Stock
                    </Badge>
                ) : product?.totalStock < 10 ? (
                    <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                        Sale
                    </Badge>
                ) : null}
            </div>
            {/* Price */}
            <CardContent className="p-4">
                <h2 className="text-xl font-bold mb-2">{product?.title}</h2>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[16px] text-muted-foreground">
                        {categoryOptionsMap[product?.category]}
                    </span>
                    <span className="flex justify-between items-center mb-2">
                        {brandOptionsMap[product?.brand]}
                    </span>
                </div>
                {/* Add To Cart */}
                <div className="flex justify-between items-center mb-2">
                    <span className={`${
                        product?.salePrice > 0 ? "line-through" : ""
                    } text-lg font-semibold text-primary`}
                    >
                        ${product?.price}
                    </span>
                     {product?.salePrice > 0 ? (
                         <span className="text-lg font-semibold text-primary">
                            ${product?.salePrice}
                         </span>
                     ) : null}
                </div>
            </CardContent>
            </div>
            <CardFooter>
                {product?.totalStock === 0 ? (
                    <Button className="w-full opacity-60 cursor-not-allowed">
                        Out Of Stock 
                    </Button>
                ) : (
                    <Button
                    onClick={() => {
                        console.log("Add to cart clicked", product?._id);
                        handleAddToCart(product?._id, product?.totalStock);
                    } }
                    className="w-full"
                    >
                        Add to cart
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}

export default ShoppingProductTile;