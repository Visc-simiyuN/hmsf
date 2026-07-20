import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Grid } from '@mui/material';
import { useLocation, useNavigate } from 'react-router';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [amount, setAmount] = useState('');
    const [partialPayment, setPartialPayment] = useState(false);

    const handlePaymentMethodChange = (event) => {
        setPaymentMethod(event.target.value);
    };

    const handleAmountChange = (event) => {
        setAmount(event.target.value);
    };

    const handlePartialPaymentChange = () => {
        setPartialPayment(!partialPayment);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Handle the payment submission logic here
        console.log('Payment Method:', paymentMethod);
        console.log('Amount:', amount);
        console.log('Partial Payment:', partialPayment);
    };
    const navigate = useNavigate()
    const location = useLocation()

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" gutterBottom>
                Checkout
            </Typography>
            <Typography variant="h6" >
                amount : {location.state.amount}
            </Typography>
            <form onSubmit={handleSubmit}>
                <FormControl component="fieldset">
                    <FormLabel component="legend">Payment Method</FormLabel>
                    <RadioGroup value={paymentMethod} onChange={handlePaymentMethodChange}>
                        <FormControlLabel value="cash" control={<Radio />} label="Cash" />
                        <FormControlLabel value="mpesa" control={<Radio />} label="Mpesa" />
                    </RadioGroup>
                </FormControl>
                <Typography variant="h6" >
            </Typography>
                <TextField
                    label="Amount"
                    value={amount}
                    onChange={handleAmountChange}
                    fullWidth
                    margin="normal"
                    type="number"
                />
                <FormControlLabel
                    control={<Radio checked={partialPayment} onChange={handlePartialPaymentChange} />}
                    label="Partial Payment"
                />
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Button variant="contained" color="primary" type="submit" fullWidth>
                            Pay Now
                        </Button>
                    </Grid>
                    <Grid item xs={6}>
                        <Button variant="outlined" color="secondary" fullWidth onClick={()=>{
                            navigate(-1);
                        }}>
                            Cancel
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Container>
    );
};

export default Checkout;