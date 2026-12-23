import axiosInstance from "./axiosInstance";

const apiService = async (httpMethod, url, reqBody, reqHeader) => {

    const reqConfig = {
        method: httpMethod,
        url: url,
        data: reqBody,
        headers: reqHeader
    };

    // Check the actual API request
    console.log("METHOD:", httpMethod);
    console.log("REQUEST URL:", axiosInstance.defaults.baseURL + url);
    console.log("REQUEST BODY:", reqBody);

    try {

        const response = await axiosInstance(reqConfig);

        console.log("API SUCCESS:", response.data);

        return response;

    }
    catch (error) {

        console.log("API ERROR STATUS:", error.response?.status);
        console.log("API ERROR DATA:", error.response?.data);

        throw error;

    }
};

export default apiService;