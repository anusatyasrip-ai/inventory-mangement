// frontend/src/services/productService.js
import axios from 'axios';

const API_URL = 'http://localhost:5001/api/products/';

const getProducts = () => {
    return axios.get(API_URL);
};

const createProduct = (product) => {
    return axios.post(API_URL, product);
};

const updateProduct = (id, product) => {
    return axios.put(API_URL + id, product);
};

const deleteProduct = (id) => {
    return axios.delete(API_URL + id);
};

export default {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
};