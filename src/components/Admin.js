import React, { useState, useEffect } from 'react';
import { AppBar, Avatar, Tooltip,IconButton, Box, Typography, Toolbar, Tabs, Tab, Card, Grid, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import axios from 'axios';
import LogoutIcon from '@mui/icons-material/Logout';

const Admin = () => {
    const [selectedTab, setSelectedTab] = useState(0);
    const [profileImage, setProfileImage] = useState(() => localStorage.getItem("profileImage"));
    const [jobRoles, setJobRoles] = useState([]);
    const [expandedJobId, setExpandedJobId] = useState(null);
    const [editOpen, setEditOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [open, setOpen] = useState(false);
    const [newJob, setNewJob] = useState({
        roleName: '',
        description: '',
        responsibilities: '',
        qualifications: '',
        skills: '',
        location: ''
    });

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setNewJob({
            roleName: '',
            description: '',
            responsibilities: '',
            qualifications: '',
            skills: '',
            location: ''
        });
    };
    const handleTabChange = (event, newValue) => {
        setSelectedTab(newValue);
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            setProfileImage(imageURL);
            localStorage.setItem("profileImage", imageURL);
        }
    };

    const handleAvatarClick = () => {
        document.getElementById('profile-upload').click();
    };

    const toggleExpand = (id) => {
        setExpandedJobId(prev => (prev === id ? null : id));
    };

    useEffect(() => {
        const fetchJobRoles = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get("http://localhost:5063/api/JobRoles", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setJobRoles(response.data);
            } catch (error) {
                console.error("Failed to fetch job roles:", error);
            }
        };

        if (selectedTab === 0) {
            fetchJobRoles();
        }
    }, [selectedTab]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewJob(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem("token");
            await axios.post('http://localhost:5063/api/JobRoles', newJob, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setJobRoles(prev => [...prev, newJob]);
            handleClose();
        } catch (error) {
            console.error("Failed to add job:", error);
        }
    };


    const handleEditOpen = (job) => {
        setEditingJob(job);
        setEditOpen(true);
    };


    const handleEditClose = () => {
        setEditOpen(false);
        setEditingJob(null);
    };


    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditingJob(prev => ({ ...prev, [name]: value }));
    };

    const handleEditSubmit = async () => {
        try {
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:5063/api/JobRoles/${editingJob.id}`, editingJob, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setJobRoles(prev => prev.map(job => job.id === editingJob.id ? editingJob : job));
            handleEditClose();
        } catch (error) {
            console.error("Failed to update job role:", error);
        }
    };
    return (
        <Box>
            <AppBar position="static" style={{ backgroundColor: '#154D71' }}>
                <Toolbar style={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}>
                    <Box display="flex" alignItems="center" width="100%">
                        <Box style={{ height: 60, display: 'flex', alignItems: 'center' }}>
                            <div style={{ height: 75, display: 'flex', alignItems: 'center' }}>
                                <img
                                    src="/joblogo.png"
                                    alt="Job Logo"
                                    style={{ height: '100%', transform: 'scale(1.5)', transformOrigin: 'left center', marginRight: 10 }}
                                />
                            </div>
                        </Box>

                        <Typography
                            variant="h6"
                            component="div"
                            style={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                fontWeight: 600,
                            }}
                        >
                            JobFolio
                        </Typography>

                        <Box sx={{ marginLeft: 'auto', marginRight: 2 }}>
                            <input
                                id="profile-upload"
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleImageUpload}
                            />
                            <IconButton onClick={handleAvatarClick}>
                                <Avatar
                                    alt="Profile"
                                    src={profileImage}
                                    sx={{ width: 40, height: 40, border: '2px solid white' }}
                                />
                            </IconButton>
                        </Box>
                    </Box>

                  {/* Right side: Logout */}
          <Tooltip title="Logout">
            <IconButton
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              sx={{
                backgroundColor: '#8C1007',
                color: 'white',
                width: 48,
                height: 48,
                '&:hover': {
                  backgroundColor: '#a32015',
                }
              }}
            >
              <LogoutIcon />
            </IconButton>
          </Tooltip>

                </Toolbar>

                <Tabs
                    value={selectedTab}
                    onChange={handleTabChange}
                    textColor="black"
                    centered
                    sx={{
                        backgroundColor: '#f5f4f3ff',
                        '& .MuiTab-root': {
                            color: 'black',
                        }
                    }}
                >
                    <Tab label="Dashboard" />
                    <Tab label="Resume" />
                </Tabs>
            </AppBar>

            {/* Content Section */}


            {selectedTab === 0 && (
                <Box>
                    <Box display="flex" justifyContent="flex-end" p={2}>
                        <Button variant="contained" color="primary" onClick={handleOpen}>
                            Add New Role
                        </Button>
                    </Box>

                    <Grid container direction="column" spacing={2}>
                        {jobRoles
                            .filter(job =>
                                job.roleName || job.location || job.description || job.responsibilities || job.qualifications || job.skills
                            )
                            .map(job => (
                                <Grid item key={job.id}>
                                    <Card variant="outlined" sx={{ p: 2 }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2} flexWrap="wrap">
                                            <Box minWidth={200}>
                                                <Typography variant="h6" fontWeight="bold">{job.roleName}</Typography>
                                                <Typography variant="body2" color="text.secondary">{job.location}</Typography>
                                            </Box>

                                            <Box flex={1}>
                                                <Typography variant="body2" noWrap>{job.description}</Typography>
                                                {expandedJobId === job.id && (
                                                    <Box sx={{ mt: 1 }}>
                                                        <Typography variant="subtitle2" fontWeight="bold">Responsibilities:</Typography>
                                                        <Typography variant="body2">{job.responsibilities}</Typography>

                                                        <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 1 }}>Qualifications:</Typography>
                                                        <Typography variant="body2">{job.qualifications}</Typography>

                                                        <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 1 }}>Skills:</Typography>
                                                        <Typography variant="body2">{job.skills}</Typography>
                                                    </Box>
                                                )}
                                            </Box>
                                            <Button onClick={() => handleEditOpen(job)} sx={{ ml: 1 }}>
                                                Edit
                                            </Button>
                                            <Box>
                                                <Button onClick={() => toggleExpand(job.id)}>
                                                    {expandedJobId === job.id ? "Hide Details" : "View Details"}
                                                </Button>
                                            </Box>
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                    </Grid>
                </Box>
            )}


            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Add New Job Role</DialogTitle>
                <DialogContent>
                    {['roleName', 'description', 'responsibilities', 'qualifications', 'skills', 'location'].map(field => (
                        <TextField
                            key={field}
                            margin="dense"
                            label={field.charAt(0).toUpperCase() + field.slice(1)}
                            name={field}
                            fullWidth
                            multiline
                            rows={field === 'description' || field === 'responsibilities' ? 2 : 1}
                            value={newJob[field]}
                            onChange={handleChange}
                        />
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">
                        Submit
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog open={editOpen} onClose={handleEditClose} fullWidth maxWidth="sm">
                <DialogTitle>Edit Job Role</DialogTitle>
                <DialogContent>
                    {editingJob && ['roleName', 'description', 'responsibilities', 'qualifications', 'skills', 'location'].map(field => (
                        <TextField
                            key={field}
                            margin="dense"
                            label={field.charAt(0).toUpperCase() + field.slice(1)}
                            name={field}
                            fullWidth
                            multiline
                            rows={field === 'description' || field === 'responsibilities' ? 2 : 1}
                            value={editingJob[field]}
                            onChange={handleEditChange}
                        />
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleEditClose}>Cancel</Button>
                    <Button onClick={handleEditSubmit} variant="contained" color="primary">
                        Save Changes
                    </Button>
                </DialogActions>
            </Dialog>


        </Box>
    );
};

export default Admin;
