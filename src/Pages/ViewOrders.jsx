import React, { useEffect, useState } from 'react'

import {
    getOrdersAPI,
    getOrderSummaryAPI,
    updateOrderStatusAPI,
    deleteOrderAPI
} from '../Services/allAPI'


const statusOptions = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
]


function ViewOrders() {


    const [orders, setOrders] = useState([])


    const [summary, setSummary] = useState({

        totalOrders: 0,

        totalRevenue: 0,

        pendingOrders: 0,

        processingOrders: 0,

        shippedOrders: 0,

        deliveredOrders: 0,

        cancelledOrders: 0

    })


    const [loading, setLoading] = useState(true)

    const [error, setError] = useState("")


    // Fetch orders and summary
    const loadData = async () => {

        setLoading(true)

        setError("")

        try {

            // API calls
            const ordersResult = await getOrdersAPI()

            const summaryResult = await getOrderSummaryAPI()


            // Get all orders
            if (ordersResult.status === 200) {

                setOrders(ordersResult.data.data)

            }

            else {

                setError(
                    ordersResult.response?.data?.message ||
                    "Unable to fetch orders"
                )

            }


            // Get aggregation result
            if (summaryResult.status === 200) {

                setSummary(summaryResult.data.data)

            }

        }

        catch (error) {

            console.log(error)

            setError("Something went wrong")

        }

        finally {

            setLoading(false)

        }

    }


    // Load data when page opens
    useEffect(() => {

        loadData()

    }, [])


    // Update status
    const handleStatusChange = async (orderId, status) => {

        const result = await updateOrderStatusAPI(orderId, status)

        console.log(result)


        if (result.status === 200) {

            alert("Order status updated successfully")

            loadData()

        }

        else {

            setError(
                result.response?.data?.message ||
                "Status update failed"
            )

        }

    }


    // Delete order
    const handleDelete = async (orderId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this order?"
        )


        if (confirmDelete) {

            const result = await deleteOrderAPI(orderId)

            console.log(result)


            if (result.status === 200) {

                alert("Order deleted successfully")

                loadData()

            }

            else {

                setError(
                    result.response?.data?.message ||
                    "Order deletion failed"
                )

            }

        }

    }


    return (

        <div className="p-5 md:p-10">


            <h1 className="text-3xl font-bold mb-8 text-center">

                View Orders

            </h1>


            {/* Order Summary */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">


                <div className="bg-white shadow p-5 rounded-lg">

                    <h2 className="text-gray-500">

                        Total Orders

                    </h2>

                    <p className="text-3xl font-bold text-blue-600">

                        {summary.totalOrders}

                    </p>

                </div>


                <div className="bg-white shadow p-5 rounded-lg">

                    <h2 className="text-gray-500">

                        Total Revenue

                    </h2>

                    <p className="text-3xl font-bold text-green-600">

                        ₹{Number(summary.totalRevenue).toFixed(2)}

                    </p>

                </div>


                <div className="bg-white shadow p-5 rounded-lg">

                    <h2 className="text-gray-500">

                        Pending Orders

                    </h2>

                    <p className="text-3xl font-bold text-yellow-600">

                        {summary.pendingOrders}

                    </p>

                </div>


                <div className="bg-white shadow p-5 rounded-lg">

                    <h2 className="text-gray-500">

                        Delivered Orders

                    </h2>

                    <p className="text-3xl font-bold text-purple-600">

                        {summary.deliveredOrders}

                    </p>

                </div>


            </div>


            {/* Additional Status Summary */}

            <div className="bg-white shadow rounded-lg p-5 mb-8">

                <h2 className="text-xl font-bold mb-4">

                    Order Status Summary

                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                    <p>Processing: <b>{summary.processingOrders}</b></p>

                    <p>Shipped: <b>{summary.shippedOrders}</b></p>

                    <p>Delivered: <b>{summary.deliveredOrders}</b></p>

                    <p>Cancelled: <b>{summary.cancelledOrders}</b></p>

                </div>

            </div>


            {/* Error Message */}

            {error && (

                <p className="text-red-500 text-center mb-5">

                    {error}

                </p>

            )}


            {/* Orders Table */}

            <div className="bg-white shadow rounded-lg p-5">

                <h2 className="text-2xl font-bold mb-5">

                    All Orders

                </h2>


                {loading ? (

                    <p className="text-center p-5">

                        Loading orders...

                    </p>

                ) : orders.length === 0 ? (

                    <p className="text-center p-5 text-gray-500">

                        No orders found

                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse min-w-[850px]">


                            <thead>

                                <tr className="bg-gray-100 text-left">

                                    <th className="p-3 border">Customer</th>

                                    <th className="p-3 border">Product</th>

                                    <th className="p-3 border">Quantity</th>

                                    <th className="p-3 border">Price</th>

                                    <th className="p-3 border">Total</th>

                                    <th className="p-3 border">Status</th>

                                    <th className="p-3 border">Date</th>

                                    <th className="p-3 border">Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {orders.map((order) => (

                                    <tr key={order._id}>


                                        <td className="p-3 border">

                                            {order.customerName}

                                        </td>


                                        <td className="p-3 border">

                                            {order.productName}

                                        </td>


                                        <td className="p-3 border">

                                            {order.quantity}

                                        </td>


                                        <td className="p-3 border">

                                            ₹{Number(order.price).toFixed(2)}

                                        </td>


                                        <td className="p-3 border font-semibold">

                                            ₹{Number(order.totalAmount).toFixed(2)}

                                        </td>


                                        {/* Update Status */}

                                        <td className="p-3 border">

                                            <select

                                                value={order.status}

                                                onChange={(e) => handleStatusChange(

                                                    order._id,

                                                    e.target.value

                                                )}

                                                className="border p-2 rounded"

                                            >

                                                {statusOptions.map((status) => (

                                                    <option key={status} value={status}>

                                                        {status}

                                                    </option>

                                                ))}

                                            </select>

                                        </td>


                                        <td className="p-3 border">

                                            {new Date(order.createdAt).toLocaleDateString()}

                                        </td>


                                        {/* Delete */}

                                        <td className="p-3 border">

                                            <button

                                                onClick={() => handleDelete(order._id)}

                                                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"

                                            >

                                                Delete

                                            </button>

                                        </td>


                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


        </div>

    )

}

export default ViewOrders