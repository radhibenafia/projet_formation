import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, Grid, Drawer, List, ListItem, ListItemText,
    ListItemIcon, Divider, TextField, Paper, IconButton, Card, CardContent, Dialog,
    DialogTitle, DialogContent, DialogActions, Button, Rating
} from '@mui/material';
import {
    Description, Settings, Chat, Facebook, Twitter, ArrowBack as ArrowBackIcon, Star as StarIcon
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getDoc, doc, setDoc, collection, getDocs, updateDoc, arrayUnion } from 'firebase/firestore';
import { firestore } from './firebase.ts';
import InboxIcon from '@mui/icons-material/Inbox';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { AccountCircle } from "@mui/icons-material";
import WorkIcon from '@mui/icons-material/Work';

interface UserData {
    address: string;
    birthdate: string;
    city: string;
    country: string;
    experience: string;
    type: string;
    phoneNumber: string;
    subscriptionType: string;
    dateOfInscription?: string;
}

interface Suggestion {
    comment: string;
    timestamp: Date;
}

interface MenuItem {
    text: string;
    icon: React.ReactNode;
    link?: string;         // Lien (optionnel)
    onClick?: () => void;  // Action onClick (optionnel)
}

const Principal: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [userData, setUserData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const [selectedPlan, setSelectedPlan] = useState<string>('');
    const [rating, setRating] = useState<number>(0);
    const [ratingDialogOpen, setRatingDialogOpen] = useState<boolean>(false);
    const [averageRating, setAverageRating] = useState<number>(0);
    const [contactDialogOpen, setContactDialogOpen] = useState<boolean>(false);
    const [comment, setComment] = useState<string>('');
    const [profileImageUrl, setProfileImageUrl] = useState<string>('');

    const location = useLocation();
    const navigate = useNavigate();

    // Fetch user data and profile image
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const userEmail = searchParams.get('email');
        setEmail(userEmail || '');

        const fetchUserData = async () => {
            setLoading(true);
            try {
                const docRef = doc(firestore, 'login', userEmail || '');
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUserData(docSnap.data() as UserData);
                } else {
                    console.log('No document found!');
                }
            } catch (error) {
                console.error('Error fetching user data: ', error);
            } finally {
                setLoading(false);
            }
        };

        const fetchProfileImage = async () => {
            if (userEmail) {
                try {
                    const storage = getStorage();
                    const imageRef = ref(storage, `${userEmail}`);
                    const url = await getDownloadURL(imageRef);
                    setProfileImageUrl(url);
                } catch (error) {
                    console.error('Error fetching profile image: ', error);
                }
            }
        };

        if (userEmail) {
            fetchUserData();
            fetchProfileImage();
        }
    }, [location.search]);

    // Fetch average rating
    useEffect(() => {
        const fetchAverageRating = async () => {
            try {
                const notesRef = collection(firestore, 'notes');
                const querySnapshot = await getDocs(notesRef);
                let total = 0;
                let count = 0;
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    if (data.note) {
                        total += data.note;
                        count++;
                    }
                });
                if (count > 0) {
                    setAverageRating(total / count);
                }
            } catch (error) {
                console.error('Error fetching ratings: ', error);
            }
        };

        fetchAverageRating();
    }, []);

    // Calculate trial end date for free subscription
    const calculateTrialEndDate = (dateOfInscription: string) => {
        const date = new Date(dateOfInscription);
        date.setMonth(date.getMonth() + 1);
        return date.toLocaleDateString();
    };

    // Navigate to different routes
    const handleNavigate = (route: string) => {
        navigate(route);
    };

    // Handle rating change
    const handleRatingChange = (event: React.ChangeEvent<{}>, newValue: number) => {
        setRating(newValue);
    };

    const handleOpenRatingDialog = () => {
        setRatingDialogOpen(true);
    };

    const handleCloseRatingDialog = () => {
        setRatingDialogOpen(false);
    };

    const handleSubmitRating = async () => {
        try {
            const ratingRef = doc(firestore, 'notes', email);
            await setDoc(ratingRef, {
                email: email,
                note: rating
            });
            alert('Thank you for your feedback!');
            handleCloseRatingDialog();
        } catch (error) {
            console.error('Error submitting rating: ', error);
            alert('Error submitting rating. Please try again.');
        }
    };

    // Handle comment submission
    const handleCommentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setComment(event.target.value);
    };

    const handleSubmitComment = async () => {
        if (!comment.trim()) {
            alert('Please enter a comment.');
            return;
        }

        try {
            const suggestionsCollectionRef = collection(firestore, 'suggestions');
            const docRef = doc(suggestionsCollectionRef, email);

            const newSuggestion: Suggestion = {
                comment: comment,
                timestamp: new Date()
            };

            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                await updateDoc(docRef, {
                    suggestions: arrayUnion(newSuggestion)
                });
            } else {
                await setDoc(docRef, {
                    email: email,
                    suggestions: [newSuggestion]
                });
            }

            alert('Your message has been sent!');
            setContactDialogOpen(false);
            setComment('');
        } catch (error) {
            console.error('Error submitting comment: ', error);
            alert('Error submitting message. Please try again.');
        }
    };

    const freeMenuItems: MenuItem[] = [
        { text: "FREE", icon: <Description />, link: "/Free" },
    ];

    const paidMenuItems: MenuItem[] = [
        { text: "PREMIUM", icon: <Description />, link: "/Premuim" },
        { text: "API PROJECTS", icon: <WorkIcon />, onClick: () => handleNavigate('/Pprojects') },
    ];

    const baseMenuItems: MenuItem[] = [
        { text: "LOGOUT", icon: <ArrowBackIcon />, link: "/" },
        { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
        { text: "EDIT", icon: <Settings />, onClick: () => handleNavigate(`/EditProfil?email=${encodeURIComponent(email)}`) },
        { text: "EDIT IMAGE", icon: <Settings />, onClick: () => handleNavigate(`/Machine?email=${encodeURIComponent(email)}`) },
        { text: "CHAT", icon: <Chat />, onClick: () => handleNavigate(`/Chat?email=${encodeURIComponent(email)}`) },
        { text: "RATE SITE", icon: <StarIcon />, onClick: handleOpenRatingDialog },

        { text: "ACCOUNTS", icon: <AccountCircle />, onClick: () => handleNavigate(`/Account?email=${encodeURIComponent(email)}`) },
        { text: "ADD PROJECTS", icon: <WorkIcon />, onClick: () => handleNavigate(`/Projects?email=${encodeURIComponent(email)}`) },
    ];

    const additionalMenuItems = userData?.subscriptionType === 'paid'
        ? paidMenuItems
        : userData?.subscriptionType === 'free'
            ? freeMenuItems
            : [];

    const combinedMenuItems = [
        ...baseMenuItems,
        ...additionalMenuItems,
    ];

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <Container maxWidth="xl" sx={{ mt: 4 }}>
            <Grid container spacing={3}>
                <Grid item xs={2}>
                    <Drawer
                        open={true}
                        variant="permanent"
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
                            {combinedMenuItems.map((item, index) => (
                                <ListItem button key={index} onClick={item.onClick}>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    {item.link ? (
                                        <Link to={item.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <ListItemText primary={item.text} />
                                        </Link>
                                    ) : (
                                        <ListItemText primary={item.text} />
                                    )}
                                </ListItem>
                            ))}
                        </List>
                    </Drawer>
                </Grid>

                <Grid item xs={10}>
                    <Box sx={{ p: 4 }}>
                        <Typography variant="h4" gutterBottom fontWeight={600}>
                            User Profile
                        </Typography>

                        <Grid container spacing={4} alignItems="center">
                            <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                                {profileImageUrl ? (
                                    <Card sx={{ borderRadius: '50%', width: 180, height: 180, overflow: 'hidden', boxShadow: 3 }}>
                                        <CardContent sx={{ p: 0 }}>
                                            <img
                                                src={profileImageUrl}
                                                alt="Profile"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <AccountCircle sx={{ fontSize: 120, color: '#aaa' }} />
                                )}
                            </Grid>

                            <Grid item xs={12} md={8}>
                                <Card sx={{ boxShadow: 3, borderRadius: 3 }}>
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom fontWeight={500}>
                                            {userData?.type || 'User Type'}
                                        </Typography>
                                        <Divider sx={{ mb: 2 }} />

                                        <Grid container spacing={1}>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body1"><strong>Address:</strong> {userData?.address}</Typography>
                                                <Typography variant="body1"><strong>City:</strong> {userData?.city}</Typography>
                                                <Typography variant="body1"><strong>Country:</strong> {userData?.country}</Typography>
                                                <Typography variant="body1"><strong>Birthdate:</strong> {userData?.birthdate}</Typography>
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body1"><strong>Phone:</strong> {userData?.phoneNumber}</Typography>
                                                <Typography variant="body1"><strong>Experience:</strong> {userData?.experience}</Typography>
                                                <Typography variant="body1"><strong>Subscription:</strong> {userData?.subscriptionType}</Typography>
                                                <Typography variant="body1">
                                                    <strong>Ends on:</strong>{' '}
                                                    {userData?.dateOfInscription ? calculateTrialEndDate(userData.dateOfInscription) : 'N/A'}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                        {/* Comment dialog */}
                        <Dialog open={contactDialogOpen} onClose={() => setContactDialogOpen(false)}>
                            <DialogTitle>Send Comment</DialogTitle>
                            <DialogContent>
                                <TextField
                                    label="Your Comment"
                                    multiline
                                    fullWidth
                                    rows={4}
                                    value={comment}
                                    onChange={handleCommentChange}
                                />
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={() => setContactDialogOpen(false)} color="primary">Cancel</Button>
                                <Button onClick={handleSubmitComment} color="primary">Submit</Button>
                            </DialogActions>
                        </Dialog>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );

};

export default Principal;
