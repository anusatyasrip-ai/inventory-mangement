// frontend/src/components/ProductList.js
import React from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, IconButton
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

const ProductList = ({ products, onEdit, onDelete }) => {
    return (
        <TableContainer component={Paper} sx={{ mt: 4 }}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Product Name</TableCell>
                        <TableCell>SKU</TableCell>
                        <TableCell align="right">Price</TableCell>
                        <TableCell align="right">Quantity</TableCell>
                        <TableCell align="center">Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {products.map((product) => (
                        <TableRow key={product._id}>
                            <TableCell>{product.name}</TableCell>
                            <TableCell>{product.sku}</TableCell>
                            <TableCell align="right">₹{product.price.toFixed(2)}</TableCell>
                            <TableCell align="right">{product.quantity}</TableCell>
                            <TableCell align="center">
                                <IconButton onClick={() => onEdit(product)} color="primary">
                                    <Edit />
                                </IconButton>
                                <IconButton onClick={() => onDelete(product._id)} color="error">
                                    <Delete />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default ProductList;