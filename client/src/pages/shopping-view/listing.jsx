import ProductFilter from "@/components/Shopping-view/filter";
import ShoppingProductTile from "@/components/Shopping-view/product-tile";
import { DropdownMenu,DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { fetchAllFilteredProducts , fetchProductDetails,} from "@/store/shop/products-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpDownIcon } from "lucide-react";
import { sortOptions } from "@/config";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useSearchParams } from "react-router-dom";


function createSearchParamsHelper(filterParams) {
  const queryParams = [];

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",");

      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }

  console.log(queryParams, "queryParams");

  return queryParams.join("&");
}

function ShoppingListing() {

  const dispatch = useDispatch();
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const categorySearchParam = searchParams.get("category");

  function handleSort(value) {
    setSort(value);
  }


  function handleFilter(getSectionId, getCurrentOption) {
    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      cpyFilters = {
        ...cpyFilters,
        [getSectionId]: [getCurrentOption],
      };
    } else {
      const indexOfCurrentOption =
        cpyFilters[getSectionId].indexOf(getCurrentOption);

      if (indexOfCurrentOption === -1)
        cpyFilters[getSectionId].push(getCurrentOption);
      else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);
    }
    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }

   function handleGetProductDetails(getCurrentProductId) {
    console.log(getCurrentProductId);
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
    console.log(cartItems);
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
          toast({
            title: `Only ${getQuantity} quantity can be added for this item`,
            variant: "destructive",
          });

          return;
        }
      }
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Product is added to cart",
        });
      }
    });
  }

  useEffect(()=> {
    setSort("price-lowtohigh");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, [categorySearchParam]);

  useEffect(()=> {
    if(filters && Object.keys(filters).length > 0){
    const createQueryString = createSearchParamsHelper(filters);
    setSearchParams(new URLSearchParams(createQueryString)); 
    }
  }, [filters]);

  useEffect(()=> {
    if(filters !== null && sort !== null)
    dispatch(
      fetchAllFilteredProducts( {filterParams : filters, sortparams : sort})
    );
  }, [dispatch, sort, filters]);

//   console.log(filters, searchParams.toString(), "filters");

   useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

//   console.log(productList, "productListproductListproductList");


    return (
    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 p-4 md:p-6">
            <ProductFilter filters={filters} handleFilter={handleFilter} />
            <div className="bg-background w-full rounded-lg shadow-sm">
                <div className="p-4 border-b flex items-center justify-between">
                    <h2 className="text-lg font-extrabold">All Products</h2>
                    <div className="flex items-center gap-3">
                     <span className="text-muted-foreground">
                        {productList?.length} Products
                        </span>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button 
                        variant="outline"
                        size="sm" 
                        className="flex items-center gap-1"
                        >
                            <ArrowUpDownIcon className="h-4 w-4" />
                            <span>Sort by</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                        <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                            {sortOptions.map((sortItem) => (
                                <DropdownMenuRadioItem 
                                value={sortItem.id}
                                key={sortItem.id}
                                >
                                    {sortItem.label}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {productList && productList.length > 0 
            ? productList.map((productItem) => ( 
                <ShoppingProductTile
                handleGetProductDetails={handleGetProductDetails}
                product={productItem}
                handleAddtoCart={handleAddtoCart}
                />
            ))
            : null}
        </div>
        <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
        />
    </div>
    ) ;
}

export default ShoppingListing;

// import ProductFilter from "@/components/Shopping-view/filter";
// import ShoppingProductTile from "@/components/Shopping-view/product-tile";
// import ProductDetailsDialog from "@/components/Shopping-view/product-details";

// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuRadioGroup,
//     DropdownMenuRadioItem,
//     DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import { Button } from "@/components/ui/button";
// import { toast } from "sonner";

// import {
//     fetchAllFilteredProducts,
//     fetchProductDetails,
// } from "@/store/shop/products-slice";

// import {
//     addToCart,
//     fetchCartItems,
// } from "@/store/shop/cart-slice";

// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { ArrowUpDownIcon } from "lucide-react";
// import { useSearchParams } from "react-router-dom";

// import { sortOptions } from "@/config";


// // ----------------------------------------------------
// // Helper function
// // ----------------------------------------------------

// function createSearchParamsHelper(filterParams) {
//     const queryParams = [];

//     for (const [key, value] of Object.entries(filterParams)) {
//         if (Array.isArray(value) && value.length > 0) {
//             const paramValue = value.join(",");

//             queryParams.push(
//                 `${key}=${encodeURIComponent(paramValue)}`
//             );
//         }
//     }

//     return queryParams.join("&");
// }


// // ----------------------------------------------------
// // Shopping Listing
// // ----------------------------------------------------

// function ShoppingListing() {

//     const dispatch = useDispatch();

//     // Redux
//     const {
//         productList,
//         productDetails,
//     } = useSelector((state) => state.shopProducts);

//     const cartItems = useSelector(
//         (state) => state.shopCart.cartItems
//     );

//     const user = useSelector(
//         (state) => state.auth.user
//     );

//     // Local state
//     const [filters, setFilters] = useState({});
//     const [sort, setSort] = useState(null);

//     const [
//         searchParams,
//         setSearchParams,
//     ] = useSearchParams();

//     const [
//         openDetailsDialog,
//         setOpenDetailsDialog,
//     ] = useState(false);


//     // ------------------------------------------------
//     // Category from URL
//     // ------------------------------------------------

//     const categorySearchParam =
//         searchParams.get("category");


//     // ------------------------------------------------
//     // Sort
//     // ------------------------------------------------

//     function handleSort(value) {
//         setSort(value);
//     }


//     // ------------------------------------------------
//     // Filter
//     // ------------------------------------------------

//     function handleFilter(
//         getSectionId,
//         getCurrentOption
//     ) {

//         const copiedFilters = {
//             ...filters,
//         };

//         if (!copiedFilters[getSectionId]) {

//             copiedFilters[getSectionId] = [
//                 getCurrentOption,
//             ];

//         } else {

//             const index =
//                 copiedFilters[getSectionId].indexOf(
//                     getCurrentOption
//                 );

//             if (index === -1) {

//                 copiedFilters[getSectionId].push(
//                     getCurrentOption
//                 );

//             } else {

//                 copiedFilters[getSectionId].splice(
//                     index,
//                     1
//                 );
//             }

//             // Remove empty filter arrays
//             if (
//                 copiedFilters[getSectionId].length === 0
//             ) {
//                 delete copiedFilters[getSectionId];
//             }
//         }

//         setFilters(copiedFilters);

//         sessionStorage.setItem(
//             "filters",
//             JSON.stringify(copiedFilters)
//         );
//     }


//     // ------------------------------------------------
//     // Product Details
//     // ------------------------------------------------

//     function handleGetProductDetails(
//         getCurrentProductId
//     ) {

//         if (!getCurrentProductId) {
//             return;
//         }

//         dispatch(
//             fetchProductDetails(
//                 getCurrentProductId
//             )
//         );
//     }


//     // ------------------------------------------------
//     // Add Product To Cart
//     // ------------------------------------------------

//     function handleAddtoCart(
//         getCurrentProductId,
//         getTotalStock
//     ) {

//         if (!user?.id) {

//             toast({
//                 title: "Please login first",
//                 variant: "destructive",
//             });

//             return;
//         }


//         const items =
//             cartItems?.items || [];


//         // Check whether product already exists
//         const existingItemIndex =
//             items.findIndex(
//                 (item) =>
//                     item.productId ===
//                     getCurrentProductId
//             );


//         // Check stock
//         if (existingItemIndex > -1) {

//             const currentQuantity =
//                 items[
//                     existingItemIndex
//                 ].quantity;

//             if (
//                 currentQuantity + 1 >
//                 getTotalStock
//             ) {

//                 toast({
//                     title: `Only ${getTotalStock} quantity available`,
//                     variant: "destructive",
//                 });

//                 return;
//             }
//         }


//         // Add to cart
//         dispatch(
//             addToCart({
//                 userId: user.id,
//                 productId: getCurrentProductId,
//                 quantity: 1,
//             })
//         ).then((data) => {

//             if (data?.payload?.success) {

//                 dispatch(
//                     fetchCartItems(user.id)
//                 );

//                 toast({
//                     title:
//                         "Product added to cart",
//                 });

//             } else {

//                 toast({
//                     title:
//                         data?.payload?.message ||
//                         "Unable to add product to cart",
//                     variant: "destructive",
//                 });
//             }
//         });
//     }


//     // ------------------------------------------------
//     // Load filters from session storage
//     // ------------------------------------------------

//     useEffect(() => {

//         const savedFilters =
//             sessionStorage.getItem(
//                 "filters"
//             );

//         let parsedFilters = {};

//         try {

//             parsedFilters =
//                 savedFilters
//                     ? JSON.parse(savedFilters)
//                     : {};

//         } catch (error) {

//             console.error(
//                 "Invalid filters in sessionStorage",
//                 error
//             );

//             parsedFilters = {};
//         }


//         setFilters(parsedFilters);

//         setSort("price-lowtohigh");

//     }, [categorySearchParam]);


//     // ------------------------------------------------
//     // Update URL when filters change
//     // ------------------------------------------------

//     useEffect(() => {

//         if (
//             filters &&
//             Object.keys(filters).length > 0
//         ) {

//             const queryString =
//                 createSearchParamsHelper(
//                     filters
//                 );

//             setSearchParams(
//                 new URLSearchParams(
//                     queryString
//                 )
//             );

//         }

//     }, [
//         filters,
//         setSearchParams,
//     ]);


//     // ------------------------------------------------
//     // Fetch products
//     // ------------------------------------------------

//     useEffect(() => {

//         if (
//             sort === null ||
//             filters === null
//         ) {
//             return;
//         }

//         dispatch(
//             fetchAllFilteredProducts({
//                 filterParams: filters,
//                 sortParams: sort,
//             })
//         );

//     }, [
//         dispatch,
//         sort,
//         filters,
//     ]);


//     // ------------------------------------------------
//     // Open product details dialog
//     // ------------------------------------------------

//     useEffect(() => {

//         if (productDetails) {

//             setOpenDetailsDialog(true);

//         }

//     }, [productDetails]);


//     // ------------------------------------------------
//     // Render
//     // ------------------------------------------------

//     return (

//         <div className="min-h-screen bg-background">

//             <div
//                 className="
//                     grid
//                     grid-cols-1
//                     md:grid-cols-[260px_1fr]
//                     gap-6
//                     p-4
//                     md:p-6
//                 "
//             >

//                 {/* -------------------------------- */}
//                 {/* FILTER SIDEBAR */}
//                 {/* -------------------------------- */}

//                 <ProductFilter
//                     filters={filters}
//                     handleFilter={handleFilter}
//                 />


//                 {/* -------------------------------- */}
//                 {/* PRODUCTS */}
//                 {/* -------------------------------- */}

//                 <div
//                     className="
//                         bg-background
//                         w-full
//                         rounded-lg
//                         shadow-sm
//                         border
//                     "
//                 >

//                     {/* ---------------------------- */}
//                     {/* HEADER */}
//                     {/* ---------------------------- */}

//                     <div
//                         className="
//                             p-4
//                             border-b
//                             flex
//                             flex-col
//                             sm:flex-row
//                             sm:items-center
//                             sm:justify-between
//                             gap-4
//                         "
//                     >

//                         <div>

//                             <h2
//                                 className="
//                                     text-lg
//                                     font-extrabold
//                                 "
//                             >
//                                 All Products
//                             </h2>

//                             <p
//                                 className="
//                                     text-sm
//                                     text-muted-foreground
//                                 "
//                             >
//                                 Explore our latest
//                                 collection
//                             </p>

//                         </div>


//                         <div
//                             className="
//                                 flex
//                                 items-center
//                                 gap-3
//                             "
//                         >

//                             <span
//                                 className="
//                                     text-sm
//                                     text-muted-foreground
//                                 "
//                             >
//                                 {productList?.length || 0}
//                                 {" "}
//                                 Products
//                             </span>


//                             {/* SORT */}
//                             <DropdownMenu>

//                                 <DropdownMenuTrigger
//                                     asChild
//                                 >

//                                     <Button
//                                         variant="outline"
//                                         size="sm"
//                                         className="
//                                             flex
//                                             items-center
//                                             gap-1
//                                         "
//                                     >

//                                         <ArrowUpDownIcon
//                                             className="
//                                                 h-4
//                                                 w-4
//                                             "
//                                         />

//                                         <span>
//                                             Sort by
//                                         </span>

//                                     </Button>

//                                 </DropdownMenuTrigger>


//                                 <DropdownMenuContent
//                                     align="end"
//                                     className="w-[200px]"
//                                 >

//                                     <DropdownMenuRadioGroup
//                                         value={sort || ""}
//                                         onValueChange={
//                                             handleSort
//                                         }
//                                     >

//                                         {sortOptions.map(
//                                             (sortItem) => (

//                                                 <DropdownMenuRadioItem
//                                                     value={
//                                                         sortItem.id
//                                                     }
//                                                     key={
//                                                         sortItem.id
//                                                     }
//                                                 >
//                                                     {
//                                                         sortItem.label
//                                                     }
//                                                 </DropdownMenuRadioItem>

//                                             )
//                                         )}

//                                     </DropdownMenuRadioGroup>

//                                 </DropdownMenuContent>

//                             </DropdownMenu>

//                         </div>

//                     </div>


//                     {/* ---------------------------- */}
//                     {/* PRODUCT GRID */}
//                     {/* ---------------------------- */}

//                     <div
//                         className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-4 "
//                     >

//                         {productList &&
//                         productList.length > 0 ? (

//                             productList.map(
//                                 (productItem) => (

//                                     <ShoppingProductTile
//                                         key={ productItem._id }                            
//                                         product={ product }
//                                         handleGetProductDetails={ handleGetProductDetails }
//                                         handleAddtoCart={ handleAddtoCart }   
//                                     />

//                                 )
//                             )

//                         ) : (

//                             <div className=" col-span-full flex flex-col items-center justify-center py-20 text-center ">
//                                 <h2 className=" text-xl font-bold mb-2 " >           
//                                     No Products Found
//                                 </h2>

//                                 <p className=" text-muted-foreground " >                                                                                                              
//                                     Try changing your
//                                     filters or search
//                                     criteria.
//                                 </p>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>


//             {/* -------------------------------- */}
//             {/* PRODUCT DETAILS */}
//             {/* -------------------------------- */}

//             <ProductDetailsDialog
//                 open={
//                     openDetailsDialog
//                 }
//                 setOpen={
//                     setOpenDetailsDialog
//                 }
//                 productDetails={
//                     productDetails
//                 }
//                 handleAddToCart={
//                     handleAddtoCart
//                 }
//             />

//         </div>

//     );
// }

// export default ShoppingListing;
