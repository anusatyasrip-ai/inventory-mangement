// frontend/src/components/ProductForm.js
import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import productService from '../services/productService';

const ProductForm = ({ productToEdit, onSave }) => {
    const [formState, setFormState] = useState({
        name: '', sku: '', price: '', quantity: ''
    });

    // When productToEdit changes, populate the form
    useEffect(() => {
        if (productToEdit) {
            setFormState(productToEdit);
        } else {
            // Clear form for new entry
            setFormState({ name: '', sku: '', price: '', quantity: '' });
        }
    }, [productToEdit]);

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (productToEdit) {
            // Update logic
            await productService.updateProduct(productToEdit._id, formState);
        } else {
            // Create logic
            await productService.createProduct(formState);
        }
        onSave(); // Trigger refresh and clear form
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4, p: 2, border: '1px solid #ccc', borderRadius: 1 }}>
            <Typography variant="h6" gutterBottom>
                {productToEdit ? 'Edit Product' : 'Add New Product'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <TextField name="name" label="Product Name" value={formState.name} onChange={handleChange} required />
                <TextField name="sku" label="SKU" value={formState.sku} onChange={handleChange} required />
                <TextField name="price" label="Price" type="number" value={formState.price} onChange={handleChange} required />
                <TextField name="quantity" label="Quantity" type="number" value={formState.quantity} onChange={handleChange} required />
                <Button type="submit" variant="contained">
                    {productToEdit ? 'Update Product' : 'Add Product'}
                </Button>
            </Box>
        </Box>
    );
};

export default ProductForm;