import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  AppBar, Box, Button, Typography, Toolbar, Tooltip, IconButton,
  Grid, Card
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

const User = () => {
  const [jobRoles, setJobRoles] = useState([]);
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;
  // Calculate indexes for slicing jobRoles
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobRoles.slice(indexOfFirstJob, indexOfLastJob);

  // Total number of pages
  const totalPages = Math.ceil(jobRoles.length / jobsPerPage);

  const toggleExpand = (id) => {
    setExpandedJobId(prevId => (prevId === id ? null : id));
  };

  // Pagination handlers
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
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
        console.log("Fetched job roles:", response);
        setJobRoles(response.data);
      } catch (error) {
        console.error("Failed to fetch job roles:", error);
      }
    };
    fetchJobRoles();
  }, []);

  return (
    <>
      <AppBar position="static" style={{ backgroundColor: '#154D71' }}>
        <Toolbar style={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}>
          {/* Left section: Logo */}
          <Box display="flex" alignItems="center">
            <div style={{ height: 75, display: 'flex', alignItems: 'center' }}>
              <img
                src="/joblogo.png"
                alt="Job Logo"
                style={{ height: '100%', transform: 'scale(1.5)', transformOrigin: 'left center', marginRight: 10 }}
              />
            </div>
            <Typography variant="h6" component="div"
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                fontWeight: 600
              }}>
              JobFolio
            </Typography>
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
      </AppBar>


      <Box display="flex">
        {/* Left Sidebar */}
        <Box height="calc(80vh - 64px)" width="250px" bgcolor="white" boxShadow={1} p={2} borderRadius={2} m={2}>
          <Typography variant="subtitle1" fontWeight="bold">Left Sidebar</Typography>
        </Box>

        {/* Right content: Job cards */}
        <Box flex={1} m={2}>
          <Grid container direction="column" spacing={2}>
            {currentJobs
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

          <Box display="flex" justifyContent="center" mt={2}>
            <Button onClick={handlePrevPage} disabled={currentPage === 1}>
              Previous
            </Button>
            <Typography variant="body2" mx={2} mt={1}>
              Page {currentPage} of {totalPages}
            </Typography>
            <Button onClick={handleNextPage} disabled={currentPage === totalPages}>
              Next
            </Button>
          </Box>

        </Box>
      </Box>

    </>
  );
};

export default User;