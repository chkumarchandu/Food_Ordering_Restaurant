//fetch the cart
//ad dthe items
//update the qwantity
//remove the items
//handle the loading and errors

import api from "../../utils/api";
import {
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
} from "../slices/cartSlice";

//fetch cart itmes

//remember the points
//get- fetch the data
//post- when we want to submit the data ex-form submissions
//put- to update the existing data
//delete - to delete the existing the data


export const fetchCartItems=()=>async(dispatch)=>{
    try {
        dispatch(cartRequest());

        const {data}=await api.get("/v1/eats/cart/get-cart");

        dispatch(cartSuccess(data.data))
        console.log("CART API",data.data)
    } catch (error) {
        dispatch(cartFail(error.responce?.data?.message))
    }
}

//add cart items
export const addItemToCart=(foodItemId,restaurantId,quantity)=>async(dispatch,getState)=>{
    try {
        dispatch(cartRequest());
        
        const {user}=getState().user;

        const {data}=await api.post("/v1/eats/cart/add-to-cart",{
            userId:user._id,
            foodItemId,restaurantId,
            quantity
        })

        dispatch(cartSuccess(data.cart))
        } catch (error) {
         dispatch(cartFail(error.responce?.data?.message))
    }
}

//update the cart quantity
export const updateCartQuantity=(foodItemId,quantity)=>async(dispatch,getState)=>{
    try {
        const {user}=getState().user;
        const {data}=await api.post("/v1/eats/cart/update-cart-item",{
            userId:user._id,
            foodItemId,quantity
        })
        dispatch(updateCartSuccess(data.cart))

    } catch (error) {
         dispatch(cartFail(error.responce?.data?.message));
    }
}

//remmove the item from cart

export const removeItemFromCart=(foodItemId)=> async(dispatch,getState)=>{
    try {
        const {user}=getState().user;
        const {data}=await api.delete("/v1/eats/cart/delete-cart-item",{
            data:{userId:user._id,foodItemId}
        })
        dispatch(updateCartSuccess(data.cart))

    } catch (error) {
         dispatch(cartFail(error.responce?.data?.message))
    }
}

