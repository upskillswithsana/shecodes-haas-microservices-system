/**********************************************************************************************************
 * @file        LoginComponent.jsx
 * @description Component for user login, using user ID, password.
 * @team        SheCodes-Hub (MSITM'26 @ McComb School of Business, UT Austin)
 * @created     2025-07-18
 * @version     v1.0.0
 **********************************************************************************************************/
import React, { useState } from 'react';

// useOutletContext is required so that nested routes(login/register/project/resouce etc page) read data passed from the parent
import { useNavigate, useOutletContext  } from 'react-router-dom';
import ReusableHeaderComponent from './ReusableHeaderComponent';
import UserCredentialForm from './UserCredentialForm';
import CancelButton from './CancelButton';
import { postToEndpoint,USER_API } from '../utils/apiHelpers';
import { showSuccess, showError } from '../utils/toastUtils';

function LoginComponent() {
  
  const [formData, setFormData] = useState({ userid: '', password: ''});
  const navigate = useNavigate();
  const { setIsLoggedIn,setNavbarMode } = useOutletContext();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  //This will be passed via the props to the CancelButton component
  const resetForm = () => {
    setFormData({userid: '', password: ''});
  };

  const handleSubmit = async (event) => {

    event.preventDefault(); // prevent unnecessary default reloading of UI

    try {

      const { ok, data } = await postToEndpoint(USER_API, 'user/login', {
        username: formData.userid,
        password: formData.password,
      });

      if (ok) {
        showSuccess(`Success: ${data.message}`);
        setIsLoggedIn(true);
        setNavbarMode("project");
        navigate('/projectoverview');
      } else {
        showError(`Error: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      showError(`Error: ${error.message}`);
    }
  };

  return (
    <div>
    <div style={{textAlign: 'center'}}>
     {/*Reusable component 'ReusableHeaderComponent' to display page title */}
      <ReusableHeaderComponent 
        title = "Welcome to User Sign-In Page"
        message="Sign in to access the SheCodes-Hub system." 
      />
    </div>
    <div style={{width: '80vw', maxWidth: '700px', margin: '2.5rem auto'  }}>
      


      <form onSubmit={handleSubmit}>

      {/*Reusable user form*/}
      <UserCredentialForm
        formData={formData}
        handleChange={handleChange}
      />

      <button type="submit" >Login</button>

      {/*Calling reusable CancelButton component*/}
      <CancelButton 
        resetForm={resetForm} 
        redirectTo="/about" 
      />

      </form>

    </div>
    </div>
  );
}

export default LoginComponent;
