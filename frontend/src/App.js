
// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    AppBar,
    Toolbar,
    Paper, // Import Paper
    Box,     // Import Box for layout
} from '@mui/material';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import ConfirmationDialog from './components/ConfirmationDialog';
import productService from './services/productService';

function App() {
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const response = await productService.getProducts();
        setProducts(response.data);
    };

    const handleSave = () => {
        fetchProducts();
        setEditingProduct(null);
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
    };

    const handleDeleteRequest = (id) => {
        setProductToDelete(id);
        setDialogOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (productToDelete) {
            await productService.deleteProduct(productToDelete);
            setDialogOpen(false);
            setProductToDelete(null);
            fetchProducts();
        }
    };

    // Style for the "frosted glass" effect on our components
    const paperStyle = {
        padding: 3,
        margin: '20px auto',
        backgroundColor: 'rgba(255, 255, 255, 0.85)', // Semi-transparent white
        backdropFilter: 'blur(10px)', // The blur effect
        borderRadius: '10px',
    };

    return (
        <Box> {/* Use Box as the main wrapper instead of Div */}
            <AppBar position="static" sx={{ backgroundColor: 'rgba(2, 48, 71, 0.9)' }}>
                <Toolbar>
                    <Typography variant="h5">Inventory Management System</Typography>
                </Toolbar>
            </AppBar>

            {/* Use Container to center and constrain the width of the content */}
            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <Paper sx={paperStyle} elevation={3}>
                    <ProductForm
                        productToEdit={editingProduct}
                        onSave={handleSave}
                    />
                </Paper>

                <Paper sx={paperStyle} elevation={3}>
                    <ProductList
                        products={products}
                        onEdit={handleEdit}
                        onDelete={handleDeleteRequest}
                    />
                </Paper>
            </Container>

            <ConfirmationDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Confirm Deletion"
                message="Are you sure you want to delete this product? This action cannot be undone."
            />
        </Box>
    );
}

export default App;