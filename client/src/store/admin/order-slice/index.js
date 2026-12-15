import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  orderList: [],
  orderDetails: null,
};

export const getAllOrdersForAdmin = createAsyncThunk(
  "/adminOrders/getAllOrdersForAdmin",
  async () => {
    const response = await axios.get("http://localhost:5000/api/admin/orders/list");
    return response?.data;
  }
);

export const getOrderDetailsForAdmin = createAsyncThunk(
  "/adminOrders/getOrderDetailsForAdmin",
  async (id) => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/orders/details/${id}`
    );
    return response?.data;
  }
);

export const updateOrderStatus = createAsyncThunk(
  "/adminOrders/updateOrderStatus",
  async ({ id, orderStatus }) => {
    const response = await axios.put(
      `http://localhost:5000/api/admin/orders/update/${id}`,
      { orderStatus }
    );
    return response?.data;
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrders",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllOrdersForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload?.data || [];
      })
      .addCase(getAllOrdersForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderList = [];
      })
       .addCase(getOrderDetailsForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload?.data || null;
      })
      // .addCase(getOrderDetailsForAdmin.rejected, (state) => {
      //   state.isLoading = false;
      //   state.orderDetails = null;
      // });
      .addCase(getOrderDetailsForAdmin.rejected, (state) => {
  state.isLoading = false;
  state.orderDetails = null;
})
.addCase(updateOrderStatus.pending, (state) => {
  state.isLoading = true;
})
.addCase(updateOrderStatus.fulfilled, (state, action) => {
  state.isLoading = false;

  const updatedOrder = action.payload?.data;

  if (updatedOrder) {
    const index = state.orderList.findIndex(
      (order) => order._id === updatedOrder._id
    );

    if (index !== -1) {
      state.orderList[index] = updatedOrder;
    }

    state.orderDetails = updatedOrder;
  }
})
.addCase(updateOrderStatus.rejected, (state) => {
  state.isLoading = false;
});
  },
});

export const { resetOrderDetails } = adminOrderSlice.actions;
export default adminOrderSlice.reducer;

