import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Container,
    Typography,
    Box,
    Grid,
    Paper,
    Drawer,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    FormControl,
    Select,
    MenuItem,
    TextField,
    IconButton,
    SelectChangeEvent
} from '@mui/material';
import {
    ArrowBack as ArrowBackIcon,
    Email,
    Facebook,
    Twitter
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

interface ApiResult {
    key: string;
    url: string;
    data: string;
}

const Premuim: React.FC = () => {
    const [open, setOpen] = useState<boolean>(true);
    const [apiResults, setApiResults] = useState<ApiResult[]>([
        { key: 'api1', url: 'http://localhost:5000/ati/files/files', data: '' },
        { key: 'api2', url: 'http://localhost:5000/insights/doctorall', data: '' },
    ]);

    const [selectedLanguage, setSelectedLanguage] = useState<string>('python');
    const [selectedApi, setSelectedApi] = useState<string>('api1');
    const [searchTerm, setSearchTerm] = useState<string>('');

    const toggleDrawer = () => setOpen(!open);

    useEffect(() => {
        document.title = "API DOCUMENTATION";
        fetchData('api1');
        fetchData('api2');
    }, []);

    const fetchData = async (apiKey: string) => {
        try {
            const apiUrl = apiResults.find(api => api.key === apiKey)?.url || '';
            const response = await axios.get(apiUrl);
            setApiResults(prevState =>
                prevState.map(api =>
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

    const handleLanguageChange = (event: SelectChangeEvent<string>) => {
        setSelectedLanguage(event.target.value);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const filteredMenuItems = [
        { text: "RETOURNER", icon: <ArrowBackIcon />, link: "/Principal" }
    ].filter(item =>
        item.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const selectedApiUrl = apiResults.find(api => api.key === selectedApi)?.url || '';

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
                        PREMIUM DOCUMENTATION
                    </Typography>
                    <Typography variant="h5" paragraph>
                        Our application is a platform designed for developers...
                    </Typography>

                    <Grid container spacing={3}>
                        {apiResults.map((api, index) => (
                            <Grid item xs={6} key={index}>
                                <Paper sx={{ p: 2, mb: 2 }}>
                                    <Typography variant="h5" gutterBottom>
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
                                onChange={handleLanguageChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Select programming language' }}
                            >
                                <MenuItem value="python">Python</MenuItem>
                                <MenuItem value="javascript">JavaScript</MenuItem>
                                <MenuItem value="csharp">C#</MenuItem>
                                <MenuItem value="php">PHP</MenuItem>
                                <MenuItem value="ruby">Ruby</MenuItem>
                            </Select>
                        </FormControl>

                        {selectedLanguage === 'python' && (
                            <Paper sx={{ p: 2 }}>
                                <Typography variant="h6" gutterBottom>Python :</Typography>
                                <pre style={preStyle}>
                                    {`import requests

url = '${selectedApiUrl}'
response = requests.get(url)
print(response.json())`}
                                </pre>
                            </Paper>
                        )}
                        {selectedLanguage === 'javascript' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6" gutterBottom>JavaScript (ReactJS) :</Typography>
                                <pre style={preStyle}>
                                    {`fetch('${selectedApiUrl}')
    .then(response => response.json())
    .then(data => console.log(data));`}
                                </pre>
                            </Paper>
                        )}
                        {selectedLanguage === 'csharp' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6" gutterBottom>C# :</Typography>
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
            HttpResponseMessage response = await client.GetAsync("${selectedApiUrl}");
            response.EnsureSuccessStatusCode();
            string responseBody = await response.Content.ReadAsStringAsync();
            Console.WriteLine(responseBody);
        }
    }
}`}
                                </pre>
                            </Paper>
                        )}
                        {selectedLanguage === 'php' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6" gutterBottom>PHP :</Typography>
                                <pre style={preStyle}>
                                    {`<?php

$url = '${selectedApiUrl}';
$response = file_get_contents($url);
$data = json_decode($response, true);
print_r($data);

?>`}
                                </pre>
                            </Paper>
                        )}
                        {selectedLanguage === 'ruby' && (
                            <Paper sx={{ p: 2, mt: 2 }}>
                                <Typography variant="h6" gutterBottom>Ruby :</Typography>
                                <pre style={preStyle}>
                                    {`require 'net/http'
require 'json'

url = '${selectedApiUrl}'
uri = URI(url)
response = Net::HTTP.get(uri)
data = JSON.parse(response)
puts data`}
                                </pre>
                            </Paper>
                        )}
                    </Box>
                </Container>
            </Grid>

            <Grid item xs={12} style={{ position: 'absolute', bottom: -2800, width: '100%' }}>
                <Box sx={{ bgcolor: '#DCDCDC', py: 3, textAlign: 'center' }}>
                    <Typography variant="body1" color="textSecondary">
                        CONTACT US : radhi@gmail.com | PHONE : +216 29644585
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        COPYRIGHT ©️ 2024 RADH.B.A
                    </Typography>
                    <div>
                        <IconButton href="mailto:radhibenafia123@gmail.com" color="inherit">
                            <Email />
                        </IconButton>
                        <IconButton href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" color="inherit">
                            <Facebook />
                        </IconButton>
                        <IconButton href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" color="inherit">
                            <Twitter />
                        </IconButton>
                    </div>
                </Box>
            </Grid>
        </Grid>
    );
};

export default Premuim;
