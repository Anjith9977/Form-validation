import './App.css'
import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';
import swal from 'sweetalert';


function App() {

  const [FirstName, SetFirstName] = useState("")
  const [Email, SetEmail] = useState("")
  const [Password, SetPassword] = useState("")
  const [conformPass, SetconformPass] = useState("")
  const [InavildFname, SetInvalidFname] = useState(false)
  const [InvalidEmail, SetInvalidEmail] = useState(false)
  const [InvalidPassword, SetInvalidPassword] = useState(false)
  const [InvalidCpass, SetInvalidCpass] = useState(false)


  const RegexUname = /^[A-Za-z]{2,30}$/
  const RegexEmail = /^[\p{L}0-9._%+-]+@[\p{L}0-9.-]+\.[\p{L}]{2,63}$/u;
  const RegexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/

  const validate = (data) => {

    const name = data.name
    const value = data.value

    if (name == "FirstName") {
      SetFirstName(value)
    }
    else if (name == "Email") {
      SetEmail(value)
    }
    else if (name == "Password") {
      SetPassword(value)
    }
    else (
      SetconformPass(value)
    )

    if (RegexUname.test(value) || value == "") {
      if (name == "FirstName") {
        SetInvalidFname(false)
      }
    }else{
      if(name == "FirstName") {
        SetInvalidFname(true)
      }
    }

    if (RegexEmail.test(value) || value == "") {
      if (name == "Email") {
        SetInvalidEmail(false)
      }
    } else {
      if (name == "Email") {
        SetInvalidEmail(true)
      }
    }

    if (RegexPass.test(value) || value == "") {
      if (name == "Password") {
        SetInvalidPassword(false)
      }
    } else {
      if (name == "Password") {
        SetInvalidPassword(true)
      }
    }

    if (name == "conformPass") {
      if (value == Password || value == "") {
        SetInvalidCpass(false)
      }
      else {
        SetInvalidCpass(true)
      }
    }

  }

  const handleSubmit = () => {
    let valid = true;

    if (!RegexUname.test(FirstName)) {
      SetInvalidFname(true);
      valid = false;
    }
    if (!RegexEmail.test(Email)) {
      SetInvalidEmail(true);
      valid = false;
    }
    if (!RegexPass.test(Password)) {
      SetInvalidPassword(true);
      valid = false;
    }

    if (conformPass !== Password || conformPass === "") {
      SetInvalidCpass(true);
      valid = false;
    }
    if (valid) {
      swal("Success", "Form submitted successfully", "success")
    }
     else {
      swal("Failed", "Oops! Some fields are invalid. Please check and try again.", "error")
    }
  };

  return (

    <>
      <div className='d-flex align-items-center justify-content-center' style={{ minHeight: '100vh', background: "linear-gradient(to bottom, #D946EF, #3B82F6)", }}>
        <div style={{ backgroundColor: 'white', borderRadius: '10px' }} className='p-5'>
          <div>
            <h4 className='text-center' style={{ marginBottom: '20px' }}>Sign In</h4>
          </div>
          <form action="">
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
              <TextField name='FirstName' onChange={(e) => validate(e.target)} id="name" label="Fist name" fullWidth />
              {InavildFname && <p className='text-danger fw-bold' style={{width: '100%', fontSize: '14px', marginTop: '4px' }}>Invalid Fist name</p>}

              <TextField name='Email' onChange={(e) => validate(e.target)} id="email" label="Email" fullWidth />
              {InvalidEmail && <p className='text-danger fw-bold' style={{width: '100%', fontSize: '14px', marginTop: '4px' }}>Invalid Email</p>}

              <TextField name='Password' onChange={(e) => validate(e.target)} id="password" label="Password" fullWidth />
              {InvalidPassword && (<p className="text-danger fw-bold" style={{width: '100%', fontSize: '12px', lineHeight: '1.2', margin: '2px 0 0 0'}}> Must be 8+ chars, incl. upper, lower, digit & symbol</p>)}

              <TextField name='conformPass' onChange={(e) => validate(e.target)} id="conformpass" label="Conform Password" fullWidth />
              {InvalidCpass && (<p className="text-danger fw-bold">Passwords do not match</p>)}
            </Box>
            <Button onClick={handleSubmit} variant="contained" className="text-light" style={{ backgroundColor: 'purple' }}>SUBMIT</Button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
