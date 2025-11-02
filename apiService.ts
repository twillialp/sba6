import { handleAPIError, APIError } from "./errorHandler";


async function getProducts() {
    try {
        const response = await fetch('https://dummyjson.com/products');

        if (!response.ok) {
            throw new APIError('Error fetching data from API.', response.status);
        }

        const data = await response.json();
        
        return data.products;

    } catch (error: APIError | any) {
        handleAPIError(error);
    }
}