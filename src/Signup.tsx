import React, { useState } from 'react';
import {
  Grid, Drawer, List, ListItem, ListItemText, ListItemIcon, Divider,
  TextField, Typography, Button, Select, MenuItem
} from '@mui/material';
import { setDoc, doc } from 'firebase/firestore';
import { Description, Person, Settings } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { firestore } from './firebase.ts';
import Footer from "./component/Footer.tsx";

const Signup: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [type, setType] = useState<string>('developpeur');
  const [experience, setExperience] = useState<string>('');
  const [birthdate, setBirthdate] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [subscriptionType, setSubscriptionType] = useState<string>('free');
  const [dateOfInscription, setDateOfInscription] = useState<string>(new Date().toISOString());

  const toggleDrawer = () => setOpen(!open);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value);

  const handleSignup = async () => {
    try {
      const Data = {
        email,
        password,
        type,
        experience,
        birthdate,
        phoneNumber,
        country,
        city,
        address,
        subscriptionType,
        dateOfInscription
      };
      await setDoc(doc(firestore, 'login', email), Data);

      // Reset form
      setEmail('');
      setPassword('');
      setType('developpeur');
      setExperience('');
      setBirthdate('');
      setPhoneNumber('');
      setCountry('');
      setCity('');
      setAddress('');
      setSubscriptionType('free');
      setDateOfInscription(new Date().toISOString());
    } catch (error) {
      console.error('Error adding document: ', error);
    }
  };

  const filteredMenuItems = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/" },
    { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
    { text: "LOG IN", icon: <Person />, link: "/Login" },
    { text: "Paramètres", icon: <Settings />, link: "/" }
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
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Grid>

      <Grid item xs={6} style={{ marginTop: '10vh', textAlign: 'center' }}>
        <Typography variant="h2" gutterBottom>SIGN UP</Typography>

        <TextField label="Email" variant="outlined" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField label="Password" type="password" variant="outlined" fullWidth value={password} onChange={(e) => setPassword(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <Select value={type} onChange={(e) => setType(e.target.value)} variant="outlined" fullWidth sx={{ width: '80%', mb: 2 }}>
          <MenuItem value="developpeur">Développeur</MenuItem>
          <MenuItem value="directeur">Directeur</MenuItem>
        </Select>
        <Select value={subscriptionType} onChange={(e) => setSubscriptionType(e.target.value)} variant="outlined" fullWidth sx={{ width: '80%', mb: 2 }}>
          <MenuItem value="free">Free</MenuItem>
          <MenuItem value="paid">Paid</MenuItem>
        </Select>
        <TextField label="Experience" type="number" variant="outlined" fullWidth value={experience} onChange={(e) => setExperience(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField type="date" variant="outlined" fullWidth value={birthdate} onChange={(e) => setBirthdate(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField label="Numéro de téléphone" variant="outlined" fullWidth value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField label="Pays" variant="outlined" fullWidth value={country} onChange={(e) => setCountry(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField label="Ville" variant="outlined" fullWidth value={city} onChange={(e) => setCity(e.target.value)} sx={{ width: '80%', mb: 2 }} />
        <TextField label="Adresse" variant="outlined" fullWidth value={address} onChange={(e) => setAddress(e.target.value)} sx={{ width: '80%', mb: 2 }} />

        <Button variant="contained" color="primary" onClick={handleSignup}>Sign Up</Button>
      </Grid>

      <Footer bottom={-200} />
    </Grid>
  );
};

export default Signup;
