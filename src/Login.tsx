import React, { useState, ChangeEvent } from 'react';
import {
  Container, Typography, Grid, Drawer, List, ListItem, ListItemText,
  ListItemIcon, Divider, TextField, Button
} from '@mui/material';
import {
  Description, Person, Settings, Email, Facebook, Twitter
} from '@mui/icons-material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link, useNavigate } from 'react-router-dom';
import { getDoc, doc } from 'firebase/firestore';
import { firestore } from './firebase.ts';
import Footer from "./component/Footer.tsx";

type MenuItem = {
  text: string;
  icon: React.ReactNode;
  link: string;
};

const Login: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const navigate = useNavigate();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleLogin = async () => {
    try {
      const docRef = doc(firestore, 'login', email);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();
        if (userData.password === password) {
          alert('Login réussi ! Redirection vers la page principale.');
          navigate(`/Principal?email=${encodeURIComponent(email)}`);
        } else {
          alert('Mot de passe incorrect');
        }
      } else {
        alert('Client non trouvé dans la base de données');
      }
    } catch (error) {
      console.error('Erreur de connexion : ', error);
    }
  };

  const menuItems: MenuItem[] = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/" },
    { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
    { text: "SIGN UP", icon: <Person />, link: "/Signup" },
    { text: "Paramètres", icon: <Settings />, link: "/" }
  ];

  const filteredMenuItems = menuItems.filter(item =>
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
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Grid>

      <Grid item xs={6} style={{ marginTop: '10vh', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>
            LOGIN
          </Typography>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            value={email}
            onChange={handleEmailChange}
            sx={{ width: '80%', marginBottom: '1rem' }}
          />
          <br />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            value={password}
            onChange={handlePasswordChange}
            sx={{ width: '80%', marginBottom: '1rem' }}
          />
          <br />
          <Button variant="contained" color="primary" onClick={handleLogin}>
            Login
          </Button>
        </Container>
      </Grid>

      <Footer bottom={-150} />
    </Grid>
  );
};

export default Login;
