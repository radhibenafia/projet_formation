import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Paper, Drawer, List, ListItem, ListItemText, ListItemIcon, Divider, TextField, IconButton, Button, InputAdornment } from '@mui/material';
import { Description, ArrowBack as ArrowBackIcon, Visibility, VisibilityOff } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { doc, getDoc, updateDoc, DocumentSnapshot } from 'firebase/firestore';
import { firestore } from './firebase.ts';
import Footer from "./component/Footer.tsx"; // Assurez-vous de remplacer avec votre fichier de configuration Firebase

interface UserData {
  password: string;
  phoneNumber: string;
}

const EditProfil: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const userEmail = searchParams.get('email');
    if (userEmail) {
      setEmail(userEmail);
      const fetchUserData = async () => {
        setLoading(true);
        try {
          const docRef = doc(firestore, 'login', userEmail);
          const docSnap: DocumentSnapshot = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data() as UserData; // Cast to UserData
            setPassword(data.password || '');
            setPhoneNumber(data.phoneNumber || '');
          } else {
            console.log('Aucun document trouvé !');
          }
        } catch (error) {
          console.error('Erreur lors de la récupération des données utilisateur : ', error);
        } finally {
          setLoading(false);
        }
      };

      fetchUserData();
    }
  }, [location.search]);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSave = async () => {
    if (email) {
      const docRef = doc(firestore, 'login', email);
      try {
        await updateDoc(docRef, {
          password: password,
          phoneNumber: phoneNumber
        });
        alert('Les modifications ont été enregistrées avec succès !');
      } catch (error) {
        console.error('Erreur lors de la mise à jour des données utilisateur : ', error);
        alert('Erreur lors de la sauvegarde des modifications.');
      }
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const filteredMenuItems = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/Principal" },
    { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
  ].filter(item =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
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
        {/* Main content */}
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>
            EDIT PROFILE
          </Typography>
          <Typography variant="h6" gutterBottom>
            <strong>YOUR MAIL :</strong> {email}
          </Typography>
          <TextField
            sx={{ width: '80%', marginBottom: '1rem' }}
            label="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Phone Number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            sx={{ width: '80%', marginBottom: '1rem' }}
          />
          <br />
          <Button variant="contained" color="primary" onClick={handleSave} style={{ marginTop: '20px' }}>
            Save Changes
          </Button>
        </Container>
      </Grid>
      {/* Footer */}
      <Footer bottom={-200} />
    </Grid>
  );
};

export default EditProfil;
