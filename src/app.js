import { getProducts } from '../api/productsAPI';

const products = await getProducts();
console.log(products);
