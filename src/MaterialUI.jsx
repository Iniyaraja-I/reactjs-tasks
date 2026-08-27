import React, { useState } from 'react';
import { Button, TextField, Box, Typography, Container } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const Material = () => {
    // State to toggle between light and dark theme
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Create a theme using MUI's createTheme method
    const theme = createTheme({
        palette: {
            mode: isDarkMode ? 'dark' : 'light',
        },
    });

    return (
        <ThemeProvider theme={theme}>
            <Container maxWidth="sm" sx={{ marginTop: 4 }}>
                {/* Heading */}
                <Typography variant="h4" gutterBottom>
                    MUI Material UI Sample
                </Typography>

                {/* TextField for input */}
                <TextField
                    label="Enter something"
                    variant="outlined"
                    fullWidth
                    sx={{ marginBottom: 2 }}
                />

                {/* Button to toggle between light and dark theme */}
                <Box sx={{ marginBottom: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => setIsDarkMode(!isDarkMode)}>
                        Toggle Theme
                    </Button>
                </Box>

                {/* Example Button */}
                <Box sx={{ marginBottom: 2 }}>
                    <Button variant="outlined" color="secondary">
                        Click Me
                    </Button>
                </Box>

                {/* Sample Text */}
                <Typography variant="body1">
                    This is an example of using Material UI with Emotion for styling.
                </Typography>
            </Container>
        </ThemeProvider>
    );
};

export default Material;
