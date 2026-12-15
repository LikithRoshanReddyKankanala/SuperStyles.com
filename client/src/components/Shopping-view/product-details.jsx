
// import { Button } from "../ui/button";
// import { Dialog, DialogContent } from "../ui/dialog";

// function ProductDetailsDialog({ open, setOpen}) {
//     return (
//         <Dialog open={open} onOpenChange={setOpen}>
//             <DialogContent className="grid grid-cols-2 gap-8 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw]">
//                  <div className="relative overflow-hidden rounded-lg">
//                     <img 
//                     src={produceDetails?.image}
//                     alt={produceDetails?.title}
//                     width={600}
//                     height={600}
//                     className="aspect-square w-full object-cover"
//                     />
//                  </div>
//                  <div className="">
//                     <div>
//                         <h1 className="text-3xl font-extrabold">{productDetails?.title}</h1>
//                         <p className="text-muted-foreground text-2xl mb-5 mt-4">
//                             {productDetails?.description}
//                         </p>
//                     </div>
//                     <div className="flex items-center justify-between">
//                         <p classname={`text-3xl font-bold text-primary ${
//                         productDetails?.salePrice > 0 ? "line-through" : "" 
//                     }`}
//                     >
//                         ${productDetails?.price}
//                      </p>
//                      {productionDetails?.salePrice > 0 ? (
//                         <p className="text-2xl font-bold text-muted-foreground">
//                             ${productionDetails?.salePrice}
//                         </p>
//                      ) : null}
//                     </div>
//                     <div className="flex items-center gap-2 mt-2">
//                         <div classname="flex items-center gap-0.5">
//                             <StarRatingComponent rating={averageReview} />
//                         </div>
//                         <span classname="text-muted-foreground">
//                             ({averageReview.toFixed(2)})
//                         </span>
//                     </div>
//                     <div className="mt-5 mb-5">
//                         {productDetails?.totalStock === 0 ? (
//                             <Button classname="w-full opacity-60 cursor-not-allowed">
//                                 Out of Stock
//                             </Button>
//                         ) : (
//                             <Button
//                             classname="w-full"
//                             onClick={() =>
//                                 handleAddToCart(
//                                     productDetails?._id,
//                                     productDetails?.totalStock
//                                 )
//                             }
//                         >
//                             Add to cart
//                             </Button>
//                         )}

//                     </div>
//                     <Separator />
//                     <div className="max-h-[300px] overflow-auto">
//             <h2 className="text-xl font-bold mb-4">Reviews</h2>
//             <div className="grid gap-6">
//               {reviews && reviews.length > 0 ? (
//                 reviews.map((reviewItem) => (
//                   <div className="flex gap-4">
//                     <Avatar className="w-10 h-10 border">
//                       <AvatarFallback>
//                         {reviewItem?.userName[0].toUpperCase()}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div className="grid gap-1">
//                       <div className="flex items-center gap-2">
//                         <h3 className="font-bold">{reviewItem?.userName}</h3>
//                       </div>
//                       <div className="flex items-center gap-0.5">
//                         <StarRatingComponent rating={reviewItem?.reviewValue} />
//                       </div>
//                       <p className="text-muted-foreground">
//                         {reviewItem.reviewMessage}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <h1>No Reviews</h1>
//               )}
//             </div>
//             <div className="mt-10 flex-col flex gap-2">
//               <Label>Write a review</Label>
//               <div className="flex gap-1">
//                 <StarRatingComponent
//                   rating={rating}
//                   handleRatingChange={handleRatingChange}
//                 />
//               </div>
//               <Input
//                 name="reviewMsg"
//                 value={reviewMsg}
//                 onChange={(event) => setReviewMsg(event.target.value)}
//                 placeholder="Write a review..."
//               />
//               <Button
//                 onClick={handleAddReview}
//                 disabled={reviewMsg.trim() === ""}
//               >
//                 Submit
//               </Button>
//             </div>
//           </div>
//         </div>
                 
//     </DialogContent>


//     </Dialog>
//     );
// }
// export default ProductDetailsDialog;


import { Button } from "../ui/button";
import { Dialog, DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import StarRatingComponent from "../ui/star-rating";

function ProductDetailsDialog({
  open,
  setOpen,
  productDetails,
  handleAddToCart,
  averageReview = 0,
  reviews = [],
  rating = 0,
  handleRatingChange,
  reviewMsg = "",
  setReviewMsg,
  handleAddReview,
}) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw] max-h-[90vh] overflow-y-auto">

        {/* PRODUCT IMAGE */}
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={productDetails?.image}
            alt={productDetails?.title || "Product"}
            width={600}
            height={600}
            className="aspect-square w-full object-cover rounded-lg"
          />
        </div>

        {/* PRODUCT DETAILS */}
        <div>
          {/* Title & Description */}
          <div>
            <h1 className="text-3xl font-extrabold">
              {productDetails?.title}
            </h1>

            <p className="text-muted-foreground text-lg mb-5 mt-4">
              {productDetails?.description}
            </p>
          </div>

          {/* PRICE */}
          <div className="flex items-center justify-between">
            <p
              className={`text-3xl font-bold text-primary ${
                productDetails?.salePrice > 0
                  ? "line-through"
                  : ""
              }`}
            >
              ${productDetails?.price}
            </p>

            {productDetails?.salePrice > 0 ? (
              <p className="text-2xl font-bold text-primary">
                ${productDetails?.salePrice}
              </p>
            ) : null}
          </div>

          {/* RATING */}
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center gap-0.5">
              <StarRatingComponent rating={averageReview} />
            </div>

            <span className="text-muted-foreground">
              ({Number(averageReview).toFixed(2)})
            </span>
          </div>

          {/* ADD TO CART */}
          <div className="mt-5 mb-5">
            {productDetails?.totalStock === 0 ? (
              <Button
                className="w-full opacity-60 cursor-not-allowed"
                disabled
              >
                Out of Stock
              </Button>
            ) : (
              <Button
                className="w-full"
                onClick={() =>
                  handleAddToCart(
                    productDetails?._id,
                    productDetails?.totalStock
                  )
                }
              >
                Add to cart
              </Button>
            )}
          </div>

          <Separator />

          {/* REVIEWS */}
          <div className="max-h-[300px] overflow-auto mt-5">
            <h2 className="text-xl font-bold mb-4">
              Reviews
            </h2>

            <div className="grid gap-6">
              {reviews && reviews.length > 0 ? (
                reviews.map((reviewItem, index) => (
                  <div
                    className="flex gap-4"
                    key={reviewItem?._id || index}
                  >
                    <Avatar className="w-10 h-10 border">
                      <AvatarFallback>
                        {reviewItem?.userName?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="grid gap-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold">
                          {reviewItem?.userName}
                        </h3>
                      </div>

                      <div className="flex items-center gap-0.5">
                        <StarRatingComponent
                          rating={reviewItem?.reviewValue || 0}
                        />
                      </div>

                      <p className="text-muted-foreground">
                        {reviewItem?.reviewMessage}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <h1 className="text-muted-foreground">
                  No Reviews
                </h1>
              )}
            </div>

            {/* WRITE REVIEW */}
            <div className="mt-10 flex flex-col gap-2">
              <Label>Write a review</Label>

              <div className="flex gap-1">
                <StarRatingComponent
                  rating={rating}
                  handleRatingChange={handleRatingChange}
                />
              </div>

              <Input
                name="reviewMsg"
                value={reviewMsg}
                onChange={(event) =>
                  setReviewMsg(event.target.value)
                }
                placeholder="Write a review..."
              />

              <Button
                onClick={handleAddReview}
                disabled={!reviewMsg?.trim()}
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ProductDetailsDialog;