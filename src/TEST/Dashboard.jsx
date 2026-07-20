import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Drawer, List, ListItemIcon, ListItemText, CssBaseline, ListItemButton, CardActionArea, CardHeader, Badge } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MailIcon from '@mui/icons-material/Mail';
import ChatIcon from '@mui/icons-material/Chat';
import StoreIcon from '@mui/icons-material/Store';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Card, CardContent, CardMedia, Button, Grid } from '@mui/material';
import { ArrowBack, NotificationAddOutlined, Notifications } from '@mui/icons-material';
import Stock from './Stock';
import Sales from './Sales';
import Chat from './Chat';
import Mailing from './Mailing';
import Notify from './Notify';
import { replace, useNavigate } from 'react-router';

const drawerWidth = 240;
const initialCartItems = [
    { id: 1, name: 'Product 1', description: 'Description of Product 1', price: '$10', image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Product 2', description: 'Description of Product 2', price: '$20', image: 'https://via.placeholder.com/150' },
];
const Dashboard = () => {
    const [cartItems, setCartItems] = useState(initialCartItems);
    const [open, setOpen] = React.useState(false);
    const [content, setContent] = useState(
        <Typography>
            Welcome to the Dashboard
        </Typography>
    )

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    const handleCart = ()=>{
        setContent(<CartView cartItems={cartItems} setContent={setContent}/>)
    }
    const handleNotification = ()=>{
        setContent(<Notify cartItems={cartItems} setContent={setContent}/>)
    }

    return (
        <div style={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar position="fixed" style={{ zIndex: 1201 }}>
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        style={{ marginRight: '20px' }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap>
                        Dashboard
                    </Typography>
                    <div style={{ flexGrow: 1 }} />
                    <Badge badgeContent={4} max={5} color='error'>
                        <IconButton color="inherit" onClick={handleNotification}>
                        <Notifications />
                    </IconButton>
                    </Badge>
                    
                    <IconButton color="inherit" onClick={handleCart}>
                        <ShoppingCartIcon />
                    </IconButton>
                    <IconButton color="inherit">
                        <AccountCircle />
                    </IconButton>
                </Toolbar>
            </AppBar>
            <Drawer
                variant="temporary"
                
                open={open}
                onClose={handleDrawerToggle}
                style={{ width: drawerWidth, flexShrink: 0,}}
                ModalProps={{
                    keepMounted: true, // Better open performance on mobile.
                }}
            >
                <div style={{ width: drawerWidth }}>
                    <List>
                        <ListItemButton >
                            <ListItemIcon><ShoppingCartIcon /></ListItemIcon>
                            <ListItemText primary="Sales" />
                        </ListItemButton>
                        <ListItemButton onClick={()=>setContent(<Sales setContent={setContent} />)} >
                            <ListItemIcon><ShoppingCartIcon /></ListItemIcon>
                            <ListItemText primary="Sales" />
                        </ListItemButton>
                        <ListItemButton onClick={()=>setContent(<SalesPage setContent={setContent} />)}>
                            <ListItemIcon><StoreIcon /></ListItemIcon>
                            <ListItemText primary="Items" />
                        </ListItemButton>
                        <ListItemButton onClick={()=>setContent(<Stock />)}>
                            <ListItemIcon><InventoryIcon /></ListItemIcon>
                            <ListItemText primary="Stock" />
                        </ListItemButton>
                        <ListItemButton onClick={()=>setContent(<Mailing />)}>
                            <ListItemIcon><MailIcon /></ListItemIcon>
                            <ListItemText primary="Mail" />
                        </ListItemButton>
                        <ListItemButton onClick={()=>setContent(<Chat />)}>
                            <ListItemIcon><ChatIcon /></ListItemIcon>
                            <ListItemText primary="Chat" />
                        </ListItemButton>
                    </List>
                </div>
            </Drawer>
            <main style={{ flexGrow: 1, padding: '24px', marginTop: '64px' }}>
                {content}
            </main>
        </div>
    );
};

export default Dashboard;




const products = [
    { id: 1, name: 'Product 1', description: 'Description of Product 1', price: '$10', image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Product 2', description: 'Description of Product 2', price: '$20', image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Product 3', description: 'Description of Product 3', price: '$30', image: 'https://via.placeholder.com/150' },
];

const SalesPage = (props) => {

    const {setContent} = props
    const handleAddToCart = (product) => {
        console.log(`Added ${product.name} to cart`);
    };

    return (
        <Grid container spacing={4}>
            {products.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={4}>
                    <Card>
                        <CardActionArea onClick={()=>setContent(<ProductView product={product} back={setContent}/>)}>
                        <CardMedia
                            component="img"
                            height="140"
                            image={product.image}
                            alt={product.name}
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                {product.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {product.description}
                            </Typography>
                            <Typography variant="h6" color="text.primary">
                                {product.price}
                            </Typography>
                            <Button variant="contained" color="primary" onClick={() => handleAddToCart(product)}>
                                Add to Cart
                            </Button>
                        </CardContent>
                        </CardActionArea>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

const ProductView = ({ product,back }) => {
    return (
        <Card>
            <CardHeader title={<IconButton onClick={()=>back(<SalesPage setContent={back}/>)}><ArrowBack/></IconButton>}/>
            <CardMedia
                component="img"
                height="300"
                image={product.image}
                alt={product.name}
            />
            <CardContent>
                <Typography gutterBottom variant="h4" component="div">
                    {product.name}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {product.description}
                </Typography>
                <Typography variant="h5" color="text.primary">
                    {product.price}
                </Typography>
                <Button fullWidth variant='contained'>add to cart</Button>
            </CardContent>
        </Card>
    );
};

const CartView = ({ cartItems, setContent }) => {
    const handleRemoveFromCart = (product) => {
        console.log(`Removed ${product.name} from cart`);
    };

    const navigate = useNavigate();
    return (
        <div>
            <IconButton onClick={() => setContent(<SalesPage setContent={setContent} />)}>
                <ArrowBack />
            </IconButton>
            <Typography variant="h4" gutterBottom>
                Your Cart
            </Typography>
            <Typography variant="h4" gutterBottom>
                Total : $30
            </Typography>
            <Grid container spacing={4}>
                {cartItems.length === 0 ? (
                    <Typography variant="h6">Your cart is empty</Typography>
                ) : (
                    cartItems.map((product) => (
                        <Grid item key={product.id} xs={12} sm={6} md={4}>
                            <Card>
                                <CardMedia
                                    component="img"
                                    height="140"
                                    image={product.image}
                                    alt={product.name}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        {product.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {product.description}
                                    </Typography>
                                    <Typography variant="h6" color="text.primary">
                                        {product.price}
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        onClick={() => handleRemoveFromCart(product)}
                                    >
                                        Remove from Cart
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>
            <Button fullWidth variant='contained' onClick={()=>{
                navigate('/checkout',{replace:false, state:{amount:2000}})
            }}>Check out</Button>
        </div>
    );
}