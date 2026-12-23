import apiService from "../API/apiService";


// Create order API
export const createOrderAPI = async (orderData) => {

    return await apiService("POST", "/orders", orderData)

}


// Get all orders API
export const getOrdersAPI = async () => {

    return await apiService("GET", "/orders")

}


// Get order summary API
export const getOrderSummaryAPI = async () => {

    return await apiService("GET", "/orders/summary")

}


// Update order status API
export const updateOrderStatusAPI = async (orderId, status) => {

    return await apiService(
        "PATCH",
        `/orders/${orderId}/status`,
        { status }
    )

}


// Delete order API
export const deleteOrderAPI = async (orderId) => {

    return await apiService(
        "DELETE",
        `/orders/${orderId}`
    )

}