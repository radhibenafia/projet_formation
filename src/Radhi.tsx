import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Container, Typography, Box, Grid, Paper, Drawer, List, ListItem, ListItemText,
    ListItemIcon, Divider, FormControl, Select, MenuItem, TextField
} from '@mui/material';
import { Description, Person, Settings, Email, Facebook, Twitter } from '@mui/icons-material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LockIcon from '@mui/icons-material/Lock';
import { Link } from 'react-router-dom';
import Footer from "./component/Footer.tsx";

interface ApiResult {
    key: string;
    url: string;
    data: string;
}

const Rba: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [apiResults, setApiResults] = useState<ApiResult[]>([
        { key: 'api1', url: 'http://localhost:5000/insights/doctorall', data: '' },
        { key: 'api2', url: 'http://localhost:5000/insights/doctorall', data: '' },
        { key: 'api3', url: 'http://localhost:5000/insights/doctorall', data: '' },
        { key: 'api4', url: 'http://localhost:5000/ati/files/files', data: '' },
        { key: 'api5', url: 'http://localhost:5000/ati/files/files', data: '' },
        { key: 'api6', url: 'http://localhost:5000/ati/files/files', data: '' }
    ]);

    const [selectedLanguage, setSelectedLanguage] = useState<string>('python');
    const [selectedApi, setSelectedApi] = useState<string>('api1');
    const [searchTerm, setSearchTerm] = useState<string>('');

    const toggleDrawer = () => setOpen(!open);

    useEffect(() => {
        document.title = "API DOCUMENTATION";
        apiResults.forEach(api => fetchData(api.key));
    }, []);

    const fetchData = async (apiKey: string) => {
        try {
            const apiUrl = apiResults.find(api => api.key === apiKey)?.url;
            if (!apiUrl) return;

            const response = await axios.get(apiUrl);
            setApiResults(prev =>
                prev.map(api =>
                    api.key === apiKey
                        ? { ...api, data: JSON.stringify(response.data, null, 2) }
                        : api
                )
            );
        } catch (error) {
            console.error(`Error fetching ${apiKey} data:`, error);
        }
    };

    const preStyle: React.CSSProperties = {
        backgroundColor: 'black',
        color: 'white',
        padding: '16px',
        borderRadius: '8px',
        overflow: 'auto'
    };

    const handleLanguageChange = (language: string, api: string) => {
        setSelectedLanguage(language);
        setSelectedApi(api);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const filteredMenuItems = [
        { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/" },
        { text: "LOG IN", icon: <Person />, link: "/Login" },
        { text: "SIGN UP", icon: <Person />, link: "/Signup" },
        { text: "PARAMETRES", icon: <Settings />, link: "/" },
        { text: "PRIVACY", icon: <LockIcon />, link: "/Privacy" }
    ].filter(item => item.text.toLowerCase().includes(searchTerm.toLowerCase()));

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
                        API DOCUMENTATION
                    </Typography>
                    <Typography variant="h5" paragraph>
                        Our application is a platform designed for developers, offering free access to a robust API for data analysis. It enables users to visualize and interpret complex data intuitively.
                    </Typography>

                    <Grid container spacing={3}>
                        {apiResults.map((api, index) => (
                            <Grid item xs={6} key={index}>
                                <Paper sx={{ p: 2, mb: 2 }}>
                                    <Typography variant="h5" component="h3" gutterBottom>
                                        RESULT {index + 1} :
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary" gutterBottom>
                                        {api.url}
                                    </Typography>
                                    <pre style={preStyle}>{api.data}</pre>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    <Box mt={4}>
                        <Typography variant="h4" gutterBottom>
                            API call code examples
                        </Typography>
                        <FormControl fullWidth>
                            <Select
                                value={selectedLanguage}
                                onChange={(e) => handleLanguageChange(e.target.value as string, selectedApi)}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Select programming language' }}
                            >
                                <MenuItem value="python">Python</MenuItem>
                                <MenuItem value="javascript">JavaScript</MenuItem>
                                <MenuItem value="csharp">C#</MenuItem>
                            </Select>
                        </FormControl>

                        {selectedLanguage === 'python' && (
                            <Paper sx={{ p: 2 }}>
                                <Typography variant="h6">Python :</Typography>
                                <pre style={preStyle}>
                                    {`import requests

url = '${apiResults.find(api => api.key === selectedApi)?.url}'
response = requests.get(url)
print(response.json())`}
                                </pre>
                            </Paper>
                        )}

                        {selectedLanguage === 'javascript' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6">JavaScript (ReactJS) :</Typography>
                                <pre style={preStyle}>
                                    {`fetch('${apiResults.find(api => api.key === selectedApi)?.url}')
    .then(response => response.json())
    .then(data => console.log(data));`}
                                </pre>
                            </Paper>
                        )}

                        {selectedLanguage === 'csharp' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6">C# :</Typography>
                                <pre style={preStyle}>
                                    {`using System;
using System.Net.Http;
using System.Threading.Tasks;

class Program
{
    static async Task Main()
    {
        using (HttpClient client = new HttpClient())
        {
            HttpResponseMessage response = await client.GetAsync("${apiResults.find(api => api.key === selectedApi)?.url}");
            response.EnsureSuccessStatusCode();
            string responseBody = await response.Content.ReadAsStringAsync();
            Console.WriteLine(responseBody);
        }
    }
}`}
                                </pre>
                            </Paper>
                        )}
                    </Box>
                </Container>
            </Grid>
            <Footer bottom={-1700} />
        </Grid>
    );
};

export default Rba;
