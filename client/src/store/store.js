import{ configureStore } from "@reduxjs/toolkit"; 
import authReducer from './auth-slice/index.js';
import adminproductsSlice from "./admin/products-slice" ;
import shopProductsSlice from "./shop/products-slice";    
// const { default: reducer } = require("./auth-slice");
import shopAddressSlice from "./shop/address-slice";
import shopCartSlice from "./shop/cart-slice";
import shoppingOrderSlice from "../store/shop/order-slice"
import shopSearchSlice from "./shop/search-slice";
import adminOrderSlice from "./admin/order-slice";


const store = configureStore({
    reducer : {
        auth : authReducer,
        adminProducts: adminproductsSlice,
        shopProducts : shopProductsSlice,
        shopCart : shopCartSlice,
        shopSearch : shopSearchSlice,
        shopAddress: shopAddressSlice,
        shoppingOrderSlice: shoppingOrderSlice,
        adminOrder: adminOrderSlice,
    },
});

export default store;


