import React from 'react';
import { AppBar, Box, Button, Typography, Toolbar } from '@mui/material';
import { Link } from 'react-router-dom';

const Mainpage = () => {
  return (
    <>
      <AppBar position="static" style={{ backgroundColor: '#9ECAD6' }}>
        <Toolbar style={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}>
          {/* Left section: Logo */}
          <Box display="flex" alignItems="center">
            <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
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

          {/* Right section: Login/Register buttons */}
          <Box>
            <Button color="inherit" style={{ marginRight: 10 }} component={Link} to="/Login">Login</Button>
            <Button color="inherit" variant="outlined" style={{ borderColor: '#fff', color: '#fff' }} component={Link} to="/Signup">Register</Button>
          </Box>
        </Toolbar>
      </AppBar>

     <div
  style={{
    backgroundColor: '#113F67',
    height: '600px',
    width: '100%',
    position: 'relative', // Needed for absolutely positioning the text
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: '40px',
  }}
>
  {/* Centered Text */}
  <div
    style={{
      position: 'absolute',
      top: '20%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: '#932F67',
      fontSize: '32px',
      fontWeight: 'bold',
      textAlign: 'center',
    }}
  >
    Your workplace is here
  </div>

<div
    style={{
      position: 'absolute',
      top: '40%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: '#FFFFFF',
      fontSize: '32px',
      textAlign: 'center',
    }}
  >
   Welcome back to JobFolio
  </div>
  <div
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: '#FFFFFF',
      fontSize: '32px',
      textAlign: 'center',
    }}
  >
   Build the tech career that's right for you.
  </div>

        {/* Circle 1 */}
<div
  style={{
    width: '150px',
    height: '150px',
    backgroundColor: '#E8E8E8',
    borderRadius: '50%',
    marginLeft: '60px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative', 
  
  }}
>
  <img
    src="/pf1.jpg"
    alt="Circle"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%', 
    }}
  />
 {/* Small right-side circle */}
<div
  style={{
    width: '40px',
    height: '40px',
    backgroundColor: 'white',
    borderRadius: '50%',
    position: 'absolute',
    top: '30%',
    right: '-10px',
    transform: 'translateY(-50%)',
    border: '2px solid #EB5B00', // Visible colored border
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#113F67',
    fontWeight: 'bold',
  }}
>
  <img
      src="/codeicon.png" // Assuming this image is in the public folder
      alt="User Icon"
      style={{
        width: '24px',
        height: '24px',
        objectFit: 'contain',
      }}
    />
</div>
<div
    style={{
      position: 'absolute',
      bottom: '5px',
      right: '-150px',
      backgroundColor: 'white',
      color: 'black',
      padding: '6px 12px',
     borderRadius: '5px',
       border: '2px solid #EB5B00',
      fontSize: '12px',
      whiteSpace: 'nowrap',
      boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.2)',
    }}
  >
    #match with your ideal tech job
  </div>

</div>

      

       {/* Circle 2 */}
<div
  style={{
    width: '140px',
    height: '140px',
    backgroundColor: '#E8E8E8',
    borderRadius: '50%',
    marginLeft: '200px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  }}
>
  {/* Main image inside the big circle */}
  <img
    src="/pf2.jpg"
    alt="Circle"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%',
    }}
  />

  {/* Small right-side circle with user icon */}
  <div
    style={{
      width: '40px',
      height: '40px',
      backgroundColor: 'white',
      borderRadius: '50%',
      position: 'absolute',
      top: '30%',
      right: '113px',
      transform: 'translateY(-50%)',
      border: '2px solid #BA487F',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden', // Ensures image stays circular
    }}
  >
    <img
      src="/usermainpage.png" // Assuming this image is in the public folder
      alt="User Icon"
      style={{
        width: '24px',
        height: '24px',
        objectFit: 'contain',
      }}
    />
  </div>
  <div
    style={{
      position: 'absolute',
      bottom: '5px',
      right: '110px',
      backgroundColor: 'white',
      color: 'black',
      padding: '6px 12px',
     borderRadius: '5px',
       border: '2px solid #BA487F',
      fontSize: '12px',
      whiteSpace: 'nowrap',
      boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.2)',
    }}
  >
    Connect directly to hiring teams
  </div>
</div>


       

        {/* Circle 3 */}
        <div
          style={{
            width: '130px',
            height: '130px',
            backgroundColor: '#E8E8E8',
            borderRadius: '50%',
            marginLeft: '80px',
            marginBottom: '20px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/pf3.jpg"
            alt="Circle"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>

    </>
  );
};

export default Mainpage;
