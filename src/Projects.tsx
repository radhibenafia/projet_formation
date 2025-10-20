import React, { useState, useEffect, ChangeEvent } from 'react';
import {
    Container, Typography, Grid, Paper, Drawer, List,
    ListItem, ListItemText, ListItemIcon, Divider,
    TextField, Button
} from '@mui/material';
import { Description, ArrowBack, UploadFile } from '@mui/icons-material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Footer from "./component/Footer.tsx";
import { firestore, storage } from './firebase.ts';
import {
    collection, doc, setDoc, getDocs,
    DocumentData
} from 'firebase/firestore';
import {
    ref, uploadBytes, getDownloadURL, listAll
} from 'firebase/storage';

interface Project {
    id: string;
    projectName: string;
    githubLink: string;
    senderName: string;
    timestamp: string;
    fileExists?: boolean;
    fileName?: string;
}

const Projects: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [projectName, setProjectName] = useState<string>('');
    const [githubLink, setGithubLink] = useState<string>('');
    const [senderName, setSenderName] = useState<string>('');
    const [file, setFile] = useState<File | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const navigate = useNavigate();
    const { search } = useLocation();
    const params = new URLSearchParams(search);
    const email = params.get('email');

    useEffect(() => {
        const fetchProjectsAndFiles = async () => {
            if (email) {
                try {
                    const projectsCollection = collection(firestore, 'projects');
                    const querySnapshot = await getDocs(projectsCollection);
                    const projectsList: Project[] = [];

                    querySnapshot.forEach((docSnap) => {
                        if (docSnap.id.includes(email)) {
                            const data = docSnap.data() as DocumentData;
                            projectsList.push({
                                id: docSnap.id,
                                projectName: data.projectName,
                                githubLink: data.githubLink,
                                senderName: data.senderName,
                                timestamp: data.timestamp
                            });
                        }
                    });

                    const projectsRef = ref(storage, 'projects/');
                    const fileSnapshot = await listAll(projectsRef);
                    const fileNames = fileSnapshot.items.map(item => item.name);

                    const updatedProjects = projectsList.map(project => {
                        const fileName = `${email}-${project.timestamp}.txt`;
                        const fileExists = fileNames.includes(fileName);
                        return { ...project, fileExists, fileName };
                    });

                    setProjects(updatedProjects);
                } catch (error) {
                    console.error("Error fetching projects: ", error);
                }
            }
        };

        fetchProjectsAndFiles();
    }, [email]);

    const toggleDrawer = () => {
        setOpen(!open);
    };

    const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleProjectNameChange = (event: ChangeEvent<HTMLInputElement>) => {
        setProjectName(event.target.value);
    };

    const handleGithubLinkChange = (event: ChangeEvent<HTMLInputElement>) => {
        setGithubLink(event.target.value);
    };

    const handleSenderNameChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSenderName(event.target.value);
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0] || null;
        setFile(selectedFile);
    };

    const handleAddProject = async () => {
        if (!email) return;
        const timestamp = new Date().toISOString();
        const documentId = `${email}-${timestamp}`;
        const fileName = `${email}-${timestamp}.txt`;

        try {
            await setDoc(doc(firestore, 'projects', documentId), {
                projectName,
                githubLink,
                senderName,
                timestamp,
            });

            if (file) {
                const storageRef = ref(storage, `projects/${fileName}`);
                await uploadBytes(storageRef, file);
                alert("Project and file added successfully!");
            } else {
                alert("Project added successfully without file!");
            }

            setProjectName('');
            setGithubLink('');
            setSenderName('');
            setFile(null);
        } catch (error) {
            console.error("Error adding project: ", error);
            alert("Error adding project");
        }
    };

    const filteredMenuItems = [
        { text: "RETOURNER", icon: <ArrowBack />, link: "/" },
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
                        PROJECTS MADE BY OUR API's
                    </Typography>

                    <Paper elevation={3} style={{ padding: '20px', marginBottom: '20px' }}>
                        <TextField
                            label="Project Name"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={projectName}
                            onChange={handleProjectNameChange}
                        />
                        <TextField
                            label="GitHub Link of project"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={githubLink}
                            onChange={handleGithubLinkChange}
                        />
                        <TextField
                            label="Sender Name"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={senderName}
                            onChange={handleSenderNameChange}
                        />
                        <Button
                            variant="contained"
                            component="label"
                            startIcon={<UploadFile />}
                            sx={{ mt: 2 }}
                        >
                            Upload File
                            <input
                                type="file"
                                hidden
                                accept=".txt"
                                onChange={handleFileChange}
                            />
                        </Button>
                        <Typography gutterBottom>
                            Add description for project
                        </Typography>
                        <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            style={{ marginTop: '20px' }}
                            onClick={handleAddProject}
                        >
                            Add Project
                        </Button>
                    </Paper>

                    <Paper elevation={3} style={{ padding: '20px', marginBottom: '20px' }}>
                        <Typography variant="h2" gutterBottom>
                            Your Projects Uploaded
                        </Typography>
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
                                            onClick={async () => {
                                                const fileRef = ref(storage, `projects/${project.fileName}`);
                                                try {
                                                    const url = await getDownloadURL(fileRef);
                                                    window.open(url, '_blank');
                                                } catch (error) {
                                                    console.error("Error getting file URL: ", error);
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

export default Projects;
