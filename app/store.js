import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice"
import customerReducer from "../features/customer/customerSlice"
import accountReducer from "../features/account/accountSlice"

const store = configureStore({
    reducer:{
        counter: counterReducer,
        customer: customerReducer,
        account: accountReducer,
    }
})
 
export default store;