import {
  getProducts,
  getProductByID,
  deleteProductByID,
  createProduct,
  updateProduct,
} from '../api/productsAPI';

const products = await getProducts();
console.log(products);

const product = await getProductByID(1);
console.log(product);

const deleteProduct = await deleteProductByID(1);
console.log(deleteProduct);

const tshirt = {
  title: 'Black T-shirt',
  price: 10,
  description: '',
  category: '',
  image: '',
};
const createdProduct = await createProduct(tshirt);
console.log(createdProduct);

const updatedShirt = {
  title: 'Yellow T-Shirt',
};
const updatedProduct = await updateProduct(21, updatedShirt);
console.log(updatedProduct);
