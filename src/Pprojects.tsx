import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Paper, Drawer, List, ListItem, ListItemText, ListItemIcon, Divider, TextField, Button } from '@mui/material';
import { Description, ArrowBack } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { firestore, storage } from './firebase.ts';
import { collection, getDocs } from 'firebase/firestore';
import { ref, listAll, getDownloadURL } from 'firebase/storage';
import Footer from "./component/Footer.tsx";

interface Project {
  id: string;
  projectName: string;
  githubLink: string;
  senderName: string;
  timestamp: string;
  fileExists?: boolean;
  fileURL?: string | null;
}

const Pprojects: React.FC = () => {
  const [open, setOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [projects, setProjects] = useState<Project[]>([]);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  useEffect(() => {
    const fetchProjectsAndFiles = async () => {
      try {
        const projectsCollection = collection(firestore, 'projects');
        const querySnapshot = await getDocs(projectsCollection);
        const projectsList: Project[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Project[];

        const projectsRef = ref(storage, 'projects/');
        const fileSnapshot = await listAll(projectsRef);
        const fileNames = fileSnapshot.items.map(item => item.name);

        const updatedProjects = await Promise.all(projectsList.map(async (project) => {
          const fileName = `${project.id}.txt`;
          const fileExists = fileNames.includes(fileName);
          const fileURL = fileExists ? await getDownloadURL(ref(storage, `projects/${fileName}`)) : null;
          return { ...project, fileExists, fileURL };
        }));

        setProjects(updatedProjects);

      } catch (error) {
        console.error("Error fetching projects or files: ", error);
      }
    };

    fetchProjectsAndFiles();
  }, []);

  const filteredMenuItems = [
    { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/" },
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
        <Container maxWidth="md">
          <Typography variant="h3" gutterBottom>
            PROJECTS PREMIUM ACCOUNTS
          </Typography>
          <Paper elevation={3} style={{ padding: '20px', marginBottom: '20px' }}>
            {projects.length === 0 ? (
              <Typography>No projects available</Typography>
            ) : (
              projects.map((project) => (
                <Paper key={project.id} elevation={2} style={{ padding: '10px', marginBottom: '10px' }}>
                  <Typography variant="h6">{project.projectName}</Typography>
                  <Typography variant="body2">
                    GitHub Link:{' '}
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      {project.githubLink}
                    </a>
                  </Typography>
                  <Typography variant="body2">Sender Name: {project.senderName}</Typography>
                  <Typography variant="body2">Timestamp: {project.timestamp}</Typography>
                  {project.fileExists && (
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => {
                        if (project.fileURL) {
                          window.open(project.fileURL, '_blank');
                        }
                      }}
                    >
                      Download File
                    </Button>
                  )}
                </Paper>
              ))
            )}
          </Paper>
        </Container>
      </Grid>

      <Footer bottom={-800} />
    </Grid>
  );
};

export default Pprojects;
