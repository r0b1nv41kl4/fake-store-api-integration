// toodetega seotud API tegevused
// tulevikkus axios

import { BASE_URL } from './index.js';

export const getProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) {
      throw Error('API päring ebaõnnestus!');
    }
    return await response.json();
  } catch (exception) {
    console.log(exception);
  }
};

export const getProductByID = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw Error('API päring ebaõnnestus!');
    }
    return await response.json();
  } catch (exception) {
    console.log(exception);
  }
};

export const deleteProductByID = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw Error('API päring ebaõnnestus!');
    }
    return await response.json();
  } catch (exception) {
    console.log(exception);
  }
};

export const createProduct = async (product) => {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      data: JSON.stringify(product),
    });
    if (!response.ok) {
      throw Error('API päring ebaõnnestus!');
    }
    return await response.json();
  } catch (exception) {
    console.log(exception);
  }
};

export const updateProduct = async (id, product) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      data: JSON.stringify(product),
    });
    if (!response.ok) {
      throw Error('API päring ebaõnnestus!');
    }
    return await response.json();
  } catch (exception) {
    console.log(exception);
  }
};
