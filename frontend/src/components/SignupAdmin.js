import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import '../Css/CreationM.css';

import DHeader from './D_Header';
import DSidebar from './D_Sidebar';

function SignupManager() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        CIN: '',
        institutionName: '',
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        console.log('Submitting form data:', formData);

        fetch('http://localhost:3000/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...formData,
                role: 'Manager',
            }),
        })
            .then((response) => {
                if (response.status === 201) {
                    alert('Manager created successfully!');
                    navigate('/dashboard');
                } else {
                    response.json().then((data) => {
                        alert(data.message || 'Failed to create Manager.');
                    });
                }
            })
            .catch((error) => {
                console.error('API call failed:', error);
                alert('An error occurred. Please try again.');
            });
    };

    return (
        <Box className="creationM-container">
            <DSidebar />
            <DHeader adminName="Admin Name" />

            <Typography variant="h4" gutterBottom>
                Manager Signup
            </Typography>

            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} className="creationM-field">
                        <TextField
                            label="First Name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} className="creationM-field">
                        <TextField
                            label="Last Name"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12} className="creationM-field">
                        <TextField
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12} className="creationM-field">
                        <TextField
                            label="CIN"
                            name="CIN"
                            value={formData.CIN}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12} className="creationM-field">
                        <TextField
                            label="Institution Name"
                            name="institutionName"
                            value={formData.institutionName}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>
                </Grid>
                <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <Button
                        type="submit"
                        className="creationM-button"
                        variant="contained"
                    >
                        Sign Up
                    </Button>
                </Box>
            </form>
        </Box>
    );
}

export default SignupManager;
