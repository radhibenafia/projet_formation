import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Grid, Drawer, List, ListItem,
    ListItemText, ListItemIcon, Divider, TextField, Button, Box, IconButton
} from '@mui/material';
import { Description, EmojiEmotions } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import {
    collection, query, orderBy, onSnapshot, setDoc, doc, Timestamp
} from 'firebase/firestore';
import { firestore } from './firebase.ts';
import Footer from "./component/Footer.tsx";
import EmojiPicker, { EmojiClickData } from 'emoji-picker-react';

interface Message {
    id: string;
    text: string;
    timestamp: Timestamp;
    sender: string;
    receiver: string;
}

const Messenger: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [inputMessage, setInputMessage] = useState<string>('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [emojiPickerOpen, setEmojiPickerOpen] = useState<boolean>(false);

    const { search } = useLocation();
    const params = new URLSearchParams(search);
    const email = params.get('email');
    const selectedEmail = params.get('selectedEmail');

    useEffect(() => {
        if (email && selectedEmail) {
            const chatCollection = collection(firestore, "Messenger");
            const q1 = query(chatCollection, orderBy("timestamp", "asc"));

            const unsubscribe = onSnapshot(q1, (snapshot) => {
                const fetchedMessages: Message[] = snapshot.docs
                    .map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    } as Message))
                    .filter(msg =>
                        (msg.sender === email && msg.receiver === selectedEmail) ||
                        (msg.sender === selectedEmail && msg.receiver === email)
                    );
                setMessages(fetchedMessages);
            });

            return () => unsubscribe();
        }
    }, [email, selectedEmail]);

    const toggleDrawer = () => setOpen(prev => !prev);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) =>
        setSearchTerm(event.target.value);

    const handleSendMessage = async () => {
        if (inputMessage.trim() && email && selectedEmail) {
            const now = new Date();
            const timestamp = Timestamp.fromDate(now);

            const chatId1 = `${email}to${selectedEmail}++${timestamp.toDate().toISOString()}`;

            const data = {
                text: inputMessage,
                timestamp: timestamp,
                sender: email,
                receiver: selectedEmail
            };

            try {
                await setDoc(doc(firestore, "Messenger", chatId1), data);
                setInputMessage('');
            } catch (error) {
                console.error('Error adding message: ', error);
            }
        }
    };

    const filteredMenuItems = [
        { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
    ].filter(item =>
        item.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEmojiClick = (emojiData: EmojiClickData) => {
        setInputMessage(prev => prev + emojiData.emoji);
        setEmojiPickerOpen(false);
    };

    return (
        <Grid container style={{ minHeight: '100vh' }}>
            <Grid item xs={3}>
                <Drawer
                    open={open}
                    onClose={toggleDrawer}
                    variant="persistent"
                    anchor="left"
                    sx={{
                        width: 240,
                        flexShrink: 0,
                        '& .MuiDrawer-paper': {
                            width: 240,
                            boxSizing: 'border-box',
                            bgcolor: '#DCDCDC',
                            color: 'black',
                        },
                    }}
                >
                    <Divider />
                    <List>
                        <ListItem>
                            <TextField
                                label="SEARCHING..."
                                variant="outlined"
                                fullWidth
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </ListItem>
                        {filteredMenuItems.map((item, index) => (
                            <ListItem button key={index} component={Link} to={item.link}>
                                <ListItemIcon>{item.icon}</ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItem>
                        ))}
                    </List>
                </Drawer>
            </Grid>
            <Grid item xs={9}>
                <Container maxWidth="md">
                    <Typography variant="h2" gutterBottom>
                        MESSENGER
                    </Typography>
                    <Typography variant="h6">
                        <strong>HELLO SIR :</strong> {email}
                    </Typography>
                    <br />
                    <Typography variant="h6">
                        <strong>YOUR PRIVATE DISCUSSION WITH:</strong> {selectedEmail}
                    </Typography>
                    <br />
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            height: '60vh',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            overflowY: 'auto',
                            p: 2,
                            backgroundColor: '#2e2e2e',
                        }}
                    >
                        {messages.map((msg, index) => (
                            <Box
                                key={index}
                                sx={{
                                    mb: 1,
                                    p: 2,
                                    borderRadius: '8px',
                                    bgcolor: msg.sender === email ? '#4caf50' : '#ddd',
                                    color: msg.sender === email ? '#fff' : '#000',
                                    alignSelf: msg.sender === email ? 'flex-end' : 'flex-start',
                                    maxWidth: '80%',
                                    boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.2)',
                                }}
                            >
                                <Typography variant="body2">
                                    <strong>{msg.sender}</strong> - {msg.timestamp.toDate().toLocaleString()}
                                </Typography>
                                <Typography variant="body1">{msg.text}</Typography>
                            </Box>
                        ))}
                    </Box>
                    <Box sx={{ display: 'flex', mt: 2, alignItems: 'center', bgcolor: '#ffffff', borderRadius: '8px', p: 1 }}>
                        <IconButton
                            onClick={() => setEmojiPickerOpen(prev => !prev)}
                            sx={{ mr: 1 }}
                        >
                            <EmojiEmotions />
                        </IconButton>
                        <TextField
                            label="Type a message"
                            variant="outlined"
                            fullWidth
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            sx={{ borderRadius: '20px', bgcolor: '#ffffff' }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleSendMessage}
                            sx={{ ml: 2, borderRadius: '20px' }}
                        >
                            Send
                        </Button>
                    </Box>
                    {emojiPickerOpen && (
                        <Box sx={{ position: 'absolute', bottom: '70px', right: '20px' }}>
                            <EmojiPicker onEmojiClick={handleEmojiClick} />
                        </Box>
                    )}
                </Container>
            </Grid>
            <Footer bottom={-200} />
        </Grid>
    );
};

export default Messenger;
