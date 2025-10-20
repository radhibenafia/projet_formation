// Footer.tsx
import React from 'react';
import { Grid, Box, Typography, IconButton } from '@mui/material';
import Facebook from '@mui/icons-material/Facebook';
import Twitter from '@mui/icons-material/Twitter';
import Email from '@mui/icons-material/Email';
import GitHub from '@mui/icons-material/GitHub';

interface FooterProps {
  bottom?: number;
}

const Footer: React.FC<FooterProps> = ({ bottom }) => {
  return (
    <Grid item xs={12} style={{ position: 'absolute', bottom: bottom, width: '100%' }}>
      <Box sx={{ bgcolor: '#DCDCDC', py: 3, textAlign: 'center' }}>
        <Typography variant="body1" color="textSecondary">
          CONTACT US: radhi@gmail.com | PHONE: +216 29644585
        </Typography>
        <Typography variant="body1" color="textSecondary">
          COPYRIGHT 2024 RADH.B.A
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
          <IconButton href="https://github.com/radhibenafia" target="_blank" rel="noopener noreferrer" color="inherit">
            <GitHub />
          </IconButton>
        </div>
      </Box>
    </Grid>
  );
};

export default Footer;
