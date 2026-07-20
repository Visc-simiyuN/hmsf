import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';

const initialStockItems = [
    { id: 1, name: 'Item 1', stockLevel: 10 },
    { id: 2, name: 'Item 2', stockLevel: 5 },
    { id: 3, name: 'Item 3', stockLevel: 0 },
];

const Stock = () => {
    const [stockItems, setStockItems] = useState(initialStockItems);
    const [editMode, setEditMode] = useState(null);
    const [editedItem, setEditedItem] = useState({});

    const handleEditClick = (item) => {
        setEditMode(item.id);
        setEditedItem(item);
    };

    const handleSaveClick = (id) => {
        setStockItems(stockItems.map(item => item.id === id ? editedItem : item));
        setEditMode(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedItem({ ...editedItem, [name]: value });
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Stock Management
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Item Name</TableCell>
                            <TableCell>Stock Level</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {stockItems.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    {editMode === item.id ? (
                                        <TextField
                                            name="name"
                                            value={editedItem.name}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        item.name
                                    )}
                                </TableCell>
                                <TableCell>
                                    {editMode === item.id ? (
                                        <TextField
                                            name="stockLevel"
                                            type="number"
                                            value={editedItem.stockLevel}
                                            onChange={handleChange}
                                        />
                                    ) : (
                                        item.stockLevel
                                    )}
                                    {item.stockLevel === 0 && (
                                        <Typography color="error">Out of Stock</Typography>
                                    )}
                                </TableCell>
                                <TableCell>
                                    {editMode === item.id ? (
                                        <IconButton onClick={() => handleSaveClick(item.id)}>
                                            <SaveIcon />
                                        </IconButton>
                                    ) : (
                                        <IconButton onClick={() => handleEditClick(item)}>
                                            <EditIcon />
                                        </IconButton>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default Stock;