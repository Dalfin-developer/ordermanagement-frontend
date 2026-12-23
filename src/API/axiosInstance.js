import axios from 'axios'

const axiosInstance = axios.create({

    baseURL: "http://localhost:3000",

    timeout: 5000

})


// Global response handling
axiosInstance.interceptors.response.use(

    (response) => {

        console.log("API response received")

        return response

    },

    (error) => {

        if (error.response) {

            const status = error.response.status

            if (status === 400) {
                console.log("Bad Request")
            }
            else if (status === 404) {
                console.log("Resource not found")
            }
            else if (status === 500) {
                console.log("Server Error")
            }
            else {
                console.log("HTTP Error:", status)
            }

        }

        else if (error.request) {

            console.log("No response received from server")

        }

        else {

            console.log("Error:", error.message)

        }

        return Promise.reject(error)

    }

)

export default axiosInstance