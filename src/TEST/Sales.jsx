import React, { useState } from 'react';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField } from '@mui/material';




const initialSales = [
    { id: 1, employee: 'John Doe', date: '2023-10-01', time: '10:00', amount: 100 },
    { id: 2, employee: 'Jane Smith', date: '2023-10-02', time: '11:00', amount: 200 },
    // Add more sales data here
];

const Sales = () => {

    const [sales, setSales] = useState(initialSales);
    const [editingSale, setEditingSale] = useState(null);
    const [formData, setFormData] = useState({ employee: '', date: '', time: '', amount: '' });

    const handleEdit = (sale) => {
        setEditingSale(sale);
        setFormData(sale);
    };

    const handleSave = () => {
        setSales(sales.map(sale => sale.id === editingSale.id ? formData : sale));
        setEditingSale(null);
        setFormData({ employee: '', date: '', time: '', amount: '' });
    };

    const handleSort = () => {
        const sortedSales = [...sales].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));
        setSales(sortedSales);
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>Sales</Typography>
            <Button variant="contained" color="primary" onClick={handleSort}>Sort by Date and Time</Button>
            {editingSale && (
                <form  onSubmit={handleSave}>
                    <TextField label="Employee" value={formData.employee} onChange={(e) => setFormData({ ...formData, employee: e.target.value })} />
                    <TextField label="Date" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                    <TextField label="Time" type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
                    <TextField label="Amount" type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
                    <Button variant="contained" color="primary" onClick={handleSave}>Save</Button>
                </form>
            )}
            <TableContainer component={Paper}>
                <Table >
                    <TableHead>
                        <TableRow>
                            <TableCell>Sales ID</TableCell>
                            <TableCell>Employee</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Time</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sales.map((sale) => (
                            <TableRow key={sale.id}>
                                <TableCell>{sale.id}</TableCell>
                                <TableCell>{sale.employee}</TableCell>
                                <TableCell>{sale.date}</TableCell>
                                <TableCell>{sale.time}</TableCell>
                                <TableCell>{sale.amount}</TableCell>
                                <TableCell>
                                    <Button variant="contained" color="secondary" onClick={() => handleEdit(sale)}>Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default Sales;