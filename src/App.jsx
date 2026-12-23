import React from 'react'

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Link
} from 'react-router-dom'

import PlaceOrder from './Pages/PlaceOrder'
import ViewOrders from './Pages/ViewOrders'


function App() {

    return (

        <BrowserRouter>

            <div className="min-h-screen bg-gray-100">

                {/* Navigation */}

                <nav className="bg-blue-600 text-white p-5 flex justify-between items-center">

                    <h1 className="text-2xl font-bold">

                        Order Management

                    </h1>

                    <div className="flex gap-6">

                        <Link to="/place-order">

                            Place Order

                        </Link>

                        <Link to="/view-orders">

                            View Orders

                        </Link>

                    </div>

                </nav>


                {/* Routes */}

                <Routes>

                    <Route
                        path="/"
                        element={<Navigate to="/place-order" replace />}
                    />

                    <Route
                        path="/place-order"
                        element={<PlaceOrder />}
                    />

                    <Route
                        path="/view-orders"
                        element={<ViewOrders />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/place-order" replace />}
                    />

                </Routes>

            </div>

        </BrowserRouter>

    )

}

export default App