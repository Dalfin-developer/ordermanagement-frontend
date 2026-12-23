import React, { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { createOrderAPI } from '../Services/allAPI'


function PlaceOrder() {

    const navigate = useNavigate()


    const [orderDetails, setOrderDetails] = useState({

        customerName: "",

        productName: "",

        quantity: 1,

        price: ""

    })


    const [error, setError] = useState("")

    const [loading, setLoading] = useState(false)


    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target

        setOrderDetails({

            ...orderDetails,

            [name]: value

        })

    }


    // Place order
    const handleSubmit = async (e) => {

        e.preventDefault()

        setError("")

        setLoading(true)

        try {

            // API call
            const result = await createOrderAPI({

                ...orderDetails,

                quantity: Number(orderDetails.quantity),

                price: Number(orderDetails.price)

            })


            console.log(result)


            if (result.status === 201) {

                alert("Order placed successfully")

                setOrderDetails({

                    customerName: "",

                    productName: "",

                    quantity: 1,

                    price: ""

                })

                navigate('/view-orders')

            }

            else {

                setError(
                    result.response?.data?.message ||
                    "Order creation failed"
                )

            }

        }

        catch (error) {

            console.log(error)

            setError(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong"
            )

        }

        finally {

            setLoading(false)

        }

    }


    const totalAmount =
        Number(orderDetails.quantity) * Number(orderDetails.price)


    return (

        <div className="min-h-screen flex justify-center items-center p-5">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">

                <h1 className="text-3xl font-bold text-center mb-6">

                    Place Your Order

                </h1>


                <form onSubmit={handleSubmit} className="space-y-5">


                    {/* Customer Name */}

                    <div>

                        <label className="block mb-2 font-medium">

                            Customer Name

                        </label>

                        <input

                            type="text"

                            name="customerName"

                            value={orderDetails.customerName}

                            onChange={handleChange}

                            placeholder="Enter customer name"

                            className="w-full border p-3 rounded-lg"

                            required

                        />

                    </div>


                    {/* Product Name */}

                    <div>

                        <label className="block mb-2 font-medium">

                            Product Name

                        </label>

                        <input

                            type="text"

                            name="productName"

                            value={orderDetails.productName}

                            onChange={handleChange}

                            placeholder="Enter product name"

                            className="w-full border p-3 rounded-lg"

                            required

                        />

                    </div>


                    {/* Quantity */}

                    <div>

                        <label className="block mb-2 font-medium">

                            Quantity

                        </label>

                        <input

                            type="number"

                            name="quantity"

                            value={orderDetails.quantity}

                            onChange={handleChange}

                            min="1"

                            className="w-full border p-3 rounded-lg"

                            required

                        />

                    </div>


                    {/* Price */}

                    <div>

                        <label className="block mb-2 font-medium">

                            Price Per Product

                        </label>

                        <input

                            type="number"

                            name="price"

                            value={orderDetails.price}

                            onChange={handleChange}

                            min="0"

                            step="0.01"

                            placeholder="Enter product price"

                            className="w-full border p-3 rounded-lg"

                            required

                        />

                    </div>


                    {/* Total Amount */}

                    <div className="bg-blue-50 p-4 rounded-lg">

                        <h2 className="font-semibold">

                            Total Amount:

                        </h2>

                        <p className="text-2xl font-bold text-blue-600">

                            ₹{Number.isFinite(totalAmount) ? totalAmount.toFixed(2) : "0.00"}

                        </p>

                    </div>


                    {/* Error Message */}

                    {error && (

                        <p className="text-red-500">

                            {error}

                        </p>

                    )}


                    {/* Submit Button */}

                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"

                    >

                        {loading ? "Placing Order..." : "Place Order"}

                    </button>


                </form>

            </div>

        </div>

    )

}

export default PlaceOrder