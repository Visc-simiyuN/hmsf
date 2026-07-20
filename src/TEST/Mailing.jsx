import React, { useState, useEffect } from 'react';
import { Button, TextField, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Container, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { gapi } from 'gapi-script';

const CLIENT_ID = 'YOUR_CLIENT_ID';
const API_KEY = 'YOUR_API_KEY';
const SCOPES = 'https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/gmail.modify';

const Mailing = () => {
    const [messages, setMessages] = useState([]);
    const [auth, setAuth] = useState(false);
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [body, setBody] = useState('');

    useEffect(() => {
        const initClient = () => {
            gapi.client.init({
                apiKey: API_KEY,
                clientId: CLIENT_ID,
                discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest'],
                scope: SCOPES,
            }).then(() => {
                gapi.auth2.getAuthInstance().isSignedIn.listen(setAuth);
                setAuth(gapi.auth2.getAuthInstance().isSignedIn.get());
            });
        };

        gapi.load('client:auth2', initClient);
    }, []);

    const handleAuthClick = () => {
        gapi.auth2.getAuthInstance().signIn();
    };

    const handleSignOutClick = () => {
        gapi.auth2.getAuthInstance().signOut();
    };

    const listMessages = () => {
        gapi.client.gmail.users.messages.list({
            userId: 'me',
            maxResults: 10,
        }).then(response => {
            setMessages(response.result.messages);
        });
    };

    const sendMessage = () => {
        const emailContent = `To: ${email}\r\nSubject: ${subject}\r\n\r\n${body}`;
        const base64EncodedEmail = btoa(emailContent).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

        gapi.client.gmail.users.messages.send({
            userId: 'me',
            resource: {
                raw: base64EncodedEmail,
            },
        }).then(() => {
            alert('Email sent!');
        });
    };

    const deleteMessage = (id) => {
        gapi.client.gmail.users.messages.delete({
            userId: 'me',
            id: id,
        }).then(() => {
            setMessages(messages.filter(message => message.id !== id));
        });
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>Mailing</Typography>
            {!auth ? (
                <Button variant="contained" color="primary" onClick={handleAuthClick}>Authorize</Button>
            ) : (
                <>
                    <Button variant="contained" color="secondary" onClick={handleSignOutClick}>Sign Out</Button>
                    <Button variant="contained" color="primary" onClick={listMessages}>Load Messages</Button>
                    <List>
                        {messages.map(message => (
                            <ListItem key={message.id}>
                                <ListItemText primary={message.snippet} />
                                <ListItemSecondaryAction>
                                    <IconButton edge="end" aria-label="delete" onClick={() => deleteMessage(message.id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </ListItem>
                        ))}
                    </List>
                    <TextField label="To" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
                    <TextField label="Subject" fullWidth value={subject} onChange={(e) => setSubject(e.target.value)} />
                    <TextField label="Body" fullWidth multiline rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
                    <Button variant="contained" color="primary" onClick={sendMessage}>Send Email</Button>
                </>
            )}
        </Container>
    );
};

export default Mailing;