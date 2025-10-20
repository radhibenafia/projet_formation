import React, { useState } from 'react';
import { Container, Typography, Box, Grid, Drawer, List, ListItem, ListItemText, ListItemIcon, Divider, TextField, Button, Paper } from '@mui/material';
import { Description } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from "./component/Footer.tsx";

// TypeScript Interface for Component State
interface ImageComponentState {
  open: boolean;
  searchTerm: string;
  selectedFile: File | null;
  uploading: boolean;
  imageUrl: string | null;
  email: string;
}

const firebaseConfig = {
  apiKey: "AIzaSyCWkBGtwbTi0J4DgkOqNsjcwIb2bLyXa7c",
  authDomain: "stageapplication-7f5a5.firebaseapp.com",
  projectId: "stageapplication-7f5a5",
  storageBucket: "stageapplication-7f5a5.appspot.com",
  messagingSenderId: "8209082356",
  appId: "1:8209082356:web:112c54bf7a8b5e8ef93ba1",
  measurementId: "G-RQLYQ88BW9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

const Image: React.FC = () => {
  const [state, setState] = useState<ImageComponentState>({
    open: true,
    searchTerm: '',
    selectedFile: null,
    uploading: false,
    imageUrl: null,
    email: '',
  });

  const { open, searchTerm, selectedFile, uploading, imageUrl, email } = state;
  const location = useLocation();
  const navigate = useNavigate();

  const toggleDrawer = () => {
    setState(prevState => ({ ...prevState, open: !prevState.open }));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState(prevState => ({ ...prevState, searchTerm: event.target.value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setState(prevState => ({ ...prevState, selectedFile: files[0] }));
    }
  };

  const handleUpload = async () => {
    const searchParams = new URLSearchParams(location.search);
    const userEmail = searchParams.get('email');
    setState(prevState => ({ ...prevState, email: userEmail || '' }));

    if (!selectedFile) return;

    setState(prevState => ({ ...prevState, uploading: true }));

    const storageRef = ref(storage, `${email}`);
    try {
      await uploadBytes(storageRef, selectedFile);
      const downloadURL = await getDownloadURL(storageRef);
      setState(prevState => ({ ...prevState, imageUrl: downloadURL }));
      alert('Upload successful');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed');
    } finally {
      setState(prevState => ({ ...prevState, uploading: false }));
    }
  };

  const filteredMenuItems = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/Principal" },
    { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
  ].filter(item => item.text.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Grid container style={{ minHeight: '100vh', backgroundColor: '#F2F2F2' }}>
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
            },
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
                sx={{ mb: 2 }}
              />
            </ListItem>
            {filteredMenuItems.map((item, index) => (
              <ListItem button key={index} component={Link} to={item.link}>
                <ListItemIcon>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Grid>
      <Grid item xs={9}>
        <Container maxWidth="md">

          <Typography variant="h2" gutterBottom sx={{ mb: 3 }}>
            EDIT IMAGE
          </Typography>
          <Paper elevation={3} style={{ padding: '20px', marginBottom: '180px' }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="upload-button"
              type="file"
              onChange={handleFileChange}
            />
            <label htmlFor="upload-button">
              <Button
                variant="contained"
                color="primary"
                component="span"
                sx={{ mr: 2 }}
              >
                Choose Image
              </Button>
            </label>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>
            {imageUrl && (
              <Box mt={2} sx={{ textAlign: 'center' }}>
                <Typography variant="body1" sx={{ mb: 1 }}>Uploaded Image:</Typography>
                <img src={imageUrl} alt="Uploaded" style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 8 }} />
              </Box>
            )}
          </Paper>
        </Container>
      </Grid>
      <Footer bottom={0} />
    </Grid>
  );
}

export default Image;
