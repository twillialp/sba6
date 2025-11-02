import Product from "./Product";
import { getProducts } from "./apiService";


try {
    const products: Product[] = await getProducts();
    console.log(products);
} catch (error) {
    console.error(error);
}