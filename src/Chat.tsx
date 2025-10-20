import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  TextField,
  IconButton,
  Button
} from '@mui/material';
import {
  Description,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  Timestamp,
  DocumentData
} from 'firebase/firestore';
import { firestore } from './firebase.ts';
import Footer from './component/Footer.tsx';

interface Message {
  id: string;
  text: string;
  email: string;
  timestamp: Timestamp;
}

const Chat: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [email, setEmail] = useState<string>('');
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const currentEmail = queryParams.get('email');

  useEffect(() => {
    if (currentEmail) {
      setEmail(currentEmail);

      const fetchMessages = async () => {
        try {
          const chatCollection = collection(firestore, 'chatgroup');
          const q = query(chatCollection, orderBy('timestamp', 'asc'));

          const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedMessages: Message[] = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...(doc.data() as Omit<Message, 'id'>)
            }));
            setMessages(fetchedMessages);
          });

          return () => unsubscribe();
        } catch (error) {
          console.error('Error fetching messages: ', error);
        }
      };

      fetchMessages();
    }
  }, [currentEmail]);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchTerm(event.target.value);
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim()) {
      const now = new Date();
      const data = {
        text: inputMessage,
        timestamp: Timestamp.fromDate(now),
        email: currentEmail
      };

      try {
        await addDoc(collection(firestore, 'chatgroup'), data);
        setInputMessage('');
      } catch (error) {
        console.error('Error adding message: ', error);
      }
    }
  };

  const addEmoji = (emoji: string) => {
    setInputMessage((prevMessage) => prevMessage + emoji);
  };

  const filteredMenuItems = [
    { text: 'RETOURNER', icon: <ArrowBackIcon />, link: '/Principal' },
    { text: 'DOCUMENTATION', icon: <Description />, link: '/Radhi' }
  ].filter((item) =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Grid container style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', color: '#333' }}>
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
              color: '#333',
              borderRight: '1px solid #ddd'
            }
          }}
        >
          <Divider />
          <List>
            <ListItem>
              <TextField
                label="SEARCH"
                variant="outlined"
                fullWidth
                value={searchTerm}
                onChange={handleSearchChange}
                sx={{ mb: 2, bgcolor: '#f0f0f0', borderRadius: '20px' }}
              />
            </ListItem>
            {filteredMenuItems.map((item, index) => (
              <ListItem button key={index} component={Link} to={item.link}>
                <ListItemIcon sx={{ color: '#333' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} sx={{ color: '#333' }} />
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Grid>
      <Grid item xs={9}>
        <Container maxWidth="md" style={{ paddingTop: '20px' }}>
          <Typography variant="h4" gutterBottom>
            DEVELOPER CHAT
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            <strong>Profile Email:</strong> {email}
          </Typography>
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
              boxShadow: '0px 0px 15px rgba(0, 0, 0, 0.3)',
              color: '#e0e0e0'
            }}
          >
            {messages.map((msg) => (
              <Box
                key={msg.id}
                sx={{
                  mb: 1,
                  p: 2,
                  borderRadius: '8px',
                  bgcolor: msg.email === currentEmail ? '#4caf50' : '#444',
                  color: msg.email === currentEmail ? '#e0e0e0' : '#fff',
                  alignSelf: msg.email === currentEmail ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.2)'
                }}
              >
                <Typography variant="body2">
                  <strong>{msg.email}</strong> -{' '}
                  {msg.timestamp.toDate().toLocaleString()}
                </Typography>
                <Typography variant="body1">{msg.text}</Typography>
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              display: 'flex',
              mt: 2,
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              p: 1
            }}
          >
            <TextField
              label="Type a message"
              variant="outlined"
              fullWidth
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              sx={{
                borderRadius: '20px',
                bgcolor: '#ffffff',
                color: '#000'
              }}
              InputProps={{
                style: { color: '#000' }
              }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSendMessage}
              sx={{ ml: 2, borderRadius: '20px' }}
            >
              Send
            </Button>
            <Box sx={{ ml: 2 }}>
              {['😗', '😁', '🥲', '🥰'].map((emoji) => (
                <IconButton key={emoji} onClick={() => addEmoji(emoji)}>
                  <span role="img" aria-label="emoji">
                    {emoji}
                  </span>
                </IconButton>
              ))}
            </Box>
          </Box>
        </Container>
      </Grid>
      <Footer bottom={-100} />
    </Grid>
  );
};

export default Chat;
