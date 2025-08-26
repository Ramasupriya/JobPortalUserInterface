import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  AppBar, Box, Button, Typography, Toolbar, Tooltip, IconButton,
  Grid, Card, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

const User = () => {
  const [jobRoles, setJobRoles] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null); // store clicked job
  const [currentPage, setCurrentPage] = useState(1);
  const [applyJob, setApplyJob] = useState(null); // for apply dialog
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const jobsPerPage = 5;

  // Pagination indexes
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobRoles.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobRoles.length / jobsPerPage);

  // Pagination handlers
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  // Fetch data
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
    fetchJobRoles();
  }, []);


  // File handlers
  const handleResumeUpload = (event) => {
    setResumeFile(event.target.files[0]);
  };

  const handleCoverLetterUpload = (event) => {
    setCoverLetterFile(event.target.files[0]);
  };

  // const handleSubmitApplication = () => {
  //   if (!resumeFile) {
  //     alert("Please upload your Resume before applying.");
  //     return;
  //   }
  //   // Here you’d call API to submit application
  //   alert(`Application submitted for ${applyJob.roleName}`);
  //   setApplyJob(null); // close dialog
  //   setResumeFile(null);
  //   setCoverLetterFile(null);
  // };

  const handleSubmitApplication = async () => {
  if (!resumeFile) {
    alert("Please upload your Resume before applying.");
    return;
  }

  try {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("file", resumeFile);
    formData.append("jobId", applyJob.id);
    formData.append("roleName", applyJob.roleName);
    formData.append("coverLetter", coverLetterFile || ""); // Optional

//---------
console.log('file uploading', resumeFile);
console.log('file uploading1',  applyJob.id);
console.log('file uploading2', applyJob.roleName);
console.log('file uploading3', coverLetterFile);
//-------

    const response = await axios.post(
      "http://localhost:5063/api/JobRoles/upload",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );
    console.log('response', response);

    if (response.data.success) {
      alert("Application submitted successfully!");
      setApplyJob(null);
      setResumeFile(null);
      setCoverLetterFile(null);

      //-------
      console.log('setresumefile',setResumeFile );
      //---------
    } else {
      alert("Failed to submit application");
    }
  } catch (error) {
    console.error("Error uploading resume:", error);
    alert("Something went wrong!");
  }
};


  return (
    <>
      {/* Top AppBar */}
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
                '&:hover': { backgroundColor: '#a32015' }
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
            {currentJobs.map(job => (
              <Grid item key={job.id}>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2} flexWrap="wrap">
                    <Box minWidth={200}>
                      <Typography variant="h6" fontWeight="bold">{job.roleName}</Typography>
                      <Typography variant="body2" color="text.secondary">{job.location}</Typography>
                    </Box>
                    <Box flex={1}>
                      <Typography variant="body2" noWrap>{job.description}</Typography>
                    </Box>
                    <Box>
                      <Button onClick={() => setSelectedJob(job)}>
                        View Details
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => setApplyJob(job)}
                      >
                        Apply
                      </Button>

                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          <Box display="flex" justifyContent="center" mt={2}>
            <Button onClick={handlePrevPage} disabled={currentPage === 1}>Previous</Button>
            <Typography variant="body2" mx={2} mt={1}>
              Page {currentPage} of {totalPages}
            </Typography>
            <Button onClick={handleNextPage} disabled={currentPage === totalPages}>Next</Button>
          </Box>
        </Box>
      </Box>

  
      {/* Job Details Dialog */}
      <Dialog open={!!selectedJob} onClose={() => setSelectedJob(null)} fullWidth maxWidth="md">
        {selectedJob && (
          <>
            <DialogTitle>{selectedJob.roleName}</DialogTitle>
            <DialogContent dividers>
              <Typography variant="subtitle2" fontWeight="bold">Company:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.companyName || "N/A"}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Location:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.location}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Description:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.description}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Responsibilities:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.responsibilities || "Not specified"}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Qualifications:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.qualifications || "Not specified"}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Skills:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.skills || "Not specified"}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Salary:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.salary || "Not mentioned"}
              </Typography>

              <Typography variant="subtitle2" fontWeight="bold">Posted On:</Typography>
              <Typography variant="body2" gutterBottom>
                {selectedJob.postedDate ? new Date(selectedJob.postedDate).toLocaleDateString() : "Not available"}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedJob(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
{/* Apply Dialog */}
<Dialog open={!!applyJob} onClose={() => setApplyJob(null)} fullWidth maxWidth="sm">
  {applyJob && (
    <>
      <DialogTitle>You're Applying for</DialogTitle>
      <DialogContent dividers>
        <Typography variant="h6" fontWeight="bold">{applyJob.roleName}</Typography>
        <Typography variant="subtitle2" color="text.secondary">
          {applyJob.companyName || "N/A"} • {applyJob.location}
        </Typography>

        <Typography variant="body2" sx={{ mt: 2, fontWeight: 600 }}>Step 1 of 2</Typography>

        {/* Resume Upload (Mandatory) */}
        <Box mt={2}>
          <Typography variant="subtitle1" fontWeight="bold">Resume *</Typography>
          {resumeFile ? (
            <Box display="flex" alignItems="center" justifyContent="space-between" p={1} border="1px solid #ccc" borderRadius={1} mt={1}>
              <Typography variant="body2">{resumeFile.name}</Typography>
              <Button variant="outlined" size="small" component="label">
                Replace
                <input type="file" hidden onChange={handleResumeUpload} />
              </Button>
            </Box>
          ) : (
            <Button variant="outlined" fullWidth component="label" sx={{ mt: 1 }}>
              Upload Resume 
              <input type="file" hidden onChange={handleResumeUpload} />
            </Button>
          )}

          <Typography
  variant="caption"
  display="block"
  align="center"
  sx={{ mt: 0.5, fontStyle: "italic", color: "gray" }}
>
 (.pdf, .docx)
</Typography>
        </Box>

        {/* Cover Letter Upload (Optional) */}
        <Box mt={3}>
          <Typography variant="subtitle1" fontWeight="bold">Cover Letter (Optional)</Typography>
          {coverLetterFile ? (
            <Box display="flex" alignItems="center" justifyContent="space-between" p={1} border="1px solid #ccc" borderRadius={1} mt={1}>
              <Typography variant="body2">{coverLetterFile.name}</Typography>
              <Button variant="outlined" size="small" component="label">
                Replace
                <input type="file" hidden onChange={handleCoverLetterUpload} />
              </Button>
            </Box>
          ) : (
            <Button variant="outlined" fullWidth component="label" sx={{ mt: 1 }}>
              Upload Cover Letter 
              <input type="file" hidden onChange={handleCoverLetterUpload} />
           
            </Button>
            
          )}
<Typography
  variant="caption"
  display="block"
  align="center"
  sx={{ mt: 0.5, fontStyle: "italic", color: "gray" }}
>
  (.pdf, .docx, .txt, .rtf)
</Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setApplyJob(null)}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmitApplication}>Submit</Button>
      </DialogActions>
    </>
  )}
</Dialog>


    </>
  );
};

export default User;
