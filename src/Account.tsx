import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Grid, Drawer, List, ListItem, ListItemText,
    ListItemIcon, Divider, TextField, Paper, Card, CardContent,
    CardMedia, Dialog, DialogTitle, DialogContent, DialogActions,
    Button, IconButton
} from '@mui/material';
import { Description, AccountCircle } from '@mui/icons-material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChatIcon from '@mui/icons-material/Chat';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { firestore } from './firebase.ts';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import Footer from './component/Footer.tsx';

interface UserData {
    address?: string;
    birthdate?: string;
    city?: string;
    experience?: string;
    type?: string;
    phoneNumber?: string;
    email: string;
    imageUrl?: string | null;
}

const Account: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [users, setUsers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);

    const navigate = useNavigate();
    const { search } = useLocation();
    const params = new URLSearchParams(search);
    const email = params.get('email') ?? '';

    useEffect(() => {
        const fetchUserData = async () => {
            setLoading(true);
            try {
                const usersCollection = await getDocs(collection(firestore, 'login'));
                const usersData = await Promise.all(usersCollection.docs.map(async (docSnap) => {
                    const userEmail = docSnap.id;
                    const userData = docSnap.data();
                    const storage = getStorage();
                    const imageRef = ref(storage, userEmail);
                    const imageUrl = await getDownloadURL(imageRef).catch(() => null);
                    return { ...userData, email: userEmail, imageUrl } as UserData;
                }));
                setUsers(usersData);
            } catch (error) {
                console.error('Error fetching user data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    const toggleDrawer = () => {
        setOpen(!open);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleCardClick = async (email: string) => {
        try {
            const userDocRef = doc(firestore, 'login', email);
            const userSnapshot = await getDoc(userDocRef);
            if (userSnapshot.exists()) {
                setSelectedUser({ ...userSnapshot.data(), email } as UserData);
                setDialogOpen(true);
            } else {
                console.error('No such document!');
            }
        } catch (error) {
            console.error('Error fetching user details:', error);
        }
    };

    const handleCloseDialog = () => {
        setDialogOpen(false);
        setSelectedUser(null);
    };

    const handleMessagingClick = (selectedEmail: string) => {
        navigate(`/messenger?email=${encodeURIComponent(email)}&selectedEmail=${encodeURIComponent(selectedEmail)}`);
    };

    const filteredUsers = users.filter(user =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                        <ListItem>
                            <Typography variant="body2">
                                Results found: {filteredUsers.length}
                            </Typography>
                        </ListItem>
                        <Divider />
                        <ListItem button component={Link} to="/">
                            <ListItemIcon>
                                <ArrowBackIcon />
                            </ListItemIcon>
                            <ListItemText primary="RETURN" />
                        </ListItem>
                        <ListItem button component={Link} to="/Radhi">
                            <ListItemIcon>
                                <Description />
                            </ListItemIcon>
                            <ListItemText primary="DOCUMENTATION" />
                        </ListItem>
                    </List>
                </Drawer>
            </Grid>

            <Grid item xs={9}>
                <Container maxWidth="md">
                    <Typography variant="h2" gutterBottom>
                        SEARCH ACCOUNT
                    </Typography>
                    <br />
                    <Paper elevation={3} style={{ padding: '20px', marginBottom: '20px' }}>
                        {loading ? (
                            <Typography>Loading...</Typography>
                        ) : (
                            <Grid container spacing={3}>
                                {filteredUsers.map((user, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Card>
                                            <CardMedia
                                                component="img"
                                                height="140"
                                                image={user.imageUrl || 'https://via.placeholder.com/150'}
                                                alt={user.email}
                                            />
                                            <CardContent>
                                                <Typography variant="h6">{user.email}</Typography>
                                                <IconButton
                                                    onClick={() => handleCardClick(user.email)}
                                                    aria-label="View Details"
                                                >
                                                    <AccountCircle />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => handleMessagingClick(user.email)}
                                                    aria-label="Send Message"
                                                >
                                                    <ChatIcon />
                                                </IconButton>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        )}
                    </Paper>
                </Container>
            </Grid>

            <Footer bottom={-200} />

            <Dialog open={dialogOpen} onClose={handleCloseDialog}>
                <DialogTitle>User Details</DialogTitle>
                <DialogContent>
                    {selectedUser ? (
                        <div>
                            <Typography variant="body1"><strong>Email:</strong> {selectedUser.email}</Typography>
                            <Typography variant="body1"><strong>Address:</strong> {selectedUser.address}</Typography>
                            <Typography variant="body1"><strong>Birthdate:</strong> {selectedUser.birthdate}</Typography>
                            <Typography variant="body1"><strong>City:</strong> {selectedUser.city}</Typography>
                            <Typography variant="body1"><strong>Experience:</strong> {selectedUser.experience}</Typography>
                            <Typography variant="body1"><strong>Type:</strong> {selectedUser.type}</Typography>
                            <Typography variant="body1"><strong>Phone Number:</strong> {selectedUser.phoneNumber}</Typography>
                        </div>
                    ) : (
                        <Typography>No user data available</Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
};

export default Account;
