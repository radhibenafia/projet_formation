import logo from './logo.svg';
import './App.css';
import Radhi from "./Radhi.tsx";
import Signup from "./Signup.tsx";
import Login from "./Login.tsx";
import Principal from "./Principal.tsx";
import EditProfil from "./EditProfil.tsx"
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { Email, Facebook, Twitter } from '@mui/icons-material';
import Chat from "./Chat.tsx";
import Account from "./Account.tsx"
import Footer from "./component/Footer.tsx";
import Machine from "./Machine.tsx";
import Messenger from "./Messenger.tsx";
import Projects from "./Projects.tsx";
import Pprojects from "./Pprojects.tsx";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Drawer,
  Divider,
  IconButton
} from '@mui/material';
import { Description, Person, Settings } from '@mui/icons-material';
import { useState, useEffect } from 'react';
import LockIcon from '@mui/icons-material/Lock';
import Privacy from "./Privacy.tsx";
import Free from "./Free.tsx";
import Premuim from "./Premuim.tsx";


function Home() {
  const [open, setOpen] = useState(true);

  const toggleDrawer = () => {
    setOpen(!open);
  };



  return (
    <Grid container spacing={3} style={{ minHeight: '100vh' }}>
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
              bgcolor: '#DCDCDC', // Couleur de fond du sidebar
              color: 'black', // Couleur du texte du sidebar
            },
          }}
        >
          <Divider />
          <List>


            <ListItem button component={Link} to="/Login">
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="LOG IN" />
            </ListItem>
            <ListItem button component={Link} to="/Signup">
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="SIGN UP" />
            </ListItem>


            <ListItem button component={Link} to="/Privacy">
              <ListItemIcon>
                <LockIcon />
              </ListItemIcon>
              <ListItemText primary="Privacy" />
            </ListItem>

          </List>
        </Drawer>
      </Grid>
      <Grid item xs={9}>
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>
            API DOCUMENTATION
          </Typography>
          <Typography variant="h5" paragraph>
            Our application is a platform designed for developers, offering free access to a robust API for data analysis. It enables users to visualize and interpret complex data intuitively. With customizable profile features and flexible settings, developers can tailor the experience to their specific needs. The user-friendly interface includes a sidebar for efficient and quick navigation. Designed for ease of use, our application is an essential tool for those looking to optimize their data analysis processes.
          </Typography>

          {/* Nouveau paragraphe "REGISTER APP" */}
          <Typography variant="h2" gutterBottom>
            REGISTER APP
          </Typography>
          <Typography variant="h5" paragraph>
            To create an application and utilize APIs, follow these straightforward steps:
            <br />
            <br />
            1. <strong>Planning and Objectives</strong>: Clearly define the goals of your application and the functionalities you aim to provide to users.
            <br />
            <br />
            2. <strong>Selecting APIs</strong>: Research and choose APIs that meet your application's needs. Ensure they provide the necessary data or functionalities.
            <br />
            <br />
            3. <strong>Registration and Authentication</strong>: Sign up to obtain API keys and configure authentication if required by the selected APIs.
            <br />
            <br />
            4. <strong>Integration into Your Application</strong>: Utilize libraries or SDKs provided by the APIs to integrate API calls into your application. Handle requests, responses, and errors effectively.
            <br />
            <br />
            5. <strong>Testing and Optimization</strong>: Test API integrations to ensure functionality and optimize performance. Make adjustments as needed to enhance user experience and data reliability.
          </Typography>
          <Typography variant="h2" gutterBottom>
            SUMMARY
          </Typography>
          <Typography variant="h5" paragraph>
            My healthcare application is a web-based platform designed to manage health data efficiently and securely. Users can input, track, and analyze medical information such as appointments, prescriptions, and medical history. The application ensures privacy and compliance with healthcare regulations, offering seamless access to personalized health insights and reminders. It aims to enhance patient care by enabling healthcare providers to make informed decisions based on real-time data. With intuitive user interfaces and robust security measures, the application prioritizes usability and trustworthiness in managing health-related information.
          </Typography>

        </Container>
      </Grid>
      {/* Footer */}
      <Footer bottom={-800} />
    </Grid>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Radhi" element={<Radhi />} />
        <Route path="/Privacy" element={<Privacy />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Principal" element={<Principal />} />
        <Route path="/EditProfil" element={<EditProfil />} />
        <Route path="/Chat" element={<Chat />} />
        <Route path="/Free" element={<Free />} />
        <Route path="/Premuim" element={<Premuim />} />

        <Route path="/Machine" element={<Machine />} />
        <Route path="/Account" element={<Account />} />
        <Route path="/Messenger" element={<Messenger />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Pprojects" element={<Pprojects />} />

      </Routes>
    </Router>
  );
}

export default App;
