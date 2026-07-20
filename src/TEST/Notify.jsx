import React from 'react';
import { Container, Typography, List, ListItem, ListItemText, ListItemIcon, Divider } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import WarningIcon from '@mui/icons-material/Warning';

const notifications = [
    { id: 1, message: 'Your order has been shipped.', type: 'info' },
    { id: 2, message: 'New comment on your post.', type: 'info' },
    { id: 3, message: 'Item1 is running out of stock.', type: 'warning' },
    { id: 4, message: 'Your subscription is about to expire.', type: 'info' },
];

const Notify = () => {
    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Notifications
            </Typography>
            <List>
                {notifications.map((notification) => (
                    <React.Fragment key={notification.id}>
                        <ListItem>
                            <ListItemIcon>
                                {notification.type === 'warning' ? <WarningIcon color="error" /> : <NotificationsIcon />}
                            </ListItemIcon>
                            <ListItemText primary={notification.message} />
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}
            </List>
        </Container>
    );
};

export default Notify;