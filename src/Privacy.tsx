import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  TextField
} from '@mui/material';
import {
  Description,
  Person,
  Settings,
  Email,
  Facebook,
  Twitter
} from '@mui/icons-material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import Footer from "./component/Footer.tsx";

interface MenuItemType {
  text: string;
  icon: React.ReactNode;
  link: string;
}

const Privacy: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const toggleDrawer = (): void => {
    setOpen(!open);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(event.target.value);
  };

  const filteredMenuItems: MenuItemType[] = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/" },
    { text: "DOCUMENTATION", icon: <Description />, link: "/Radhi" },
    { text: "LOG IN", icon: <Person />, link: "/Login" },
    { text: "SIGN UP", icon: <Person />, link: "/Signup" },
    { text: "Paramètres", icon: <Settings />, link: "/" }
  ].filter((item: MenuItemType) =>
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

      <Grid item xs={9}>
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>
            APP SECURITY
          </Typography>
          <Typography variant="h5" paragraph>
            Our application is committed to protecting your privacy. We ensure that all personal data collected is handled securely and in compliance with applicable laws and regulations. Your trust is important to us, and we strive to maintain the highest standards of confidentiality.
          </Typography>

          <Typography variant="h2" gutterBottom>
            PRIVACY POLICY
          </Typography>
          <Typography variant="h5" paragraph>
            A privacy policy is a document that outlines how an organization collects, uses, discloses, and manages the personal information of its users or customers. It serves to inform individuals about their rights regarding their data and how the organization ensures its protection. Privacy policies typically detail the types of data collected, the purposes for which it is used, and any third parties with whom the data may be shared. They also often include information on security measures in place to safeguard the data and provide contact details for inquiries or complaints related to privacy practices. Complying with privacy policies helps build trust and transparency between organizations and their users.
          </Typography>
        </Container>
      </Grid>

      <Footer bottom={-200} />
    </Grid>
  );
};

export default Privacy;
