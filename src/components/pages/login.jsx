

import {  signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from "../../firebase";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
const Login = () => {
    
    const[email, setEmail]=useState("")
    const[password, setPassword]=useState("")


  const handleSignUpUser=async(event)=>{
    event.preventDefault()
    try {
      const response= await signInWithEmailAndPassword(auth, email, password);
      console.log(response, "user LoggedINN");
      

    } catch (error) {
      console.log(error.message);
      
    }
  }
  return (
    <>
 <Form className='p-5' onClick={handleSignUpUser}>
    <h1> This is Login Page</h1>

      <Form.Group className="mb-3 " controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email"
         placeholder="Enter email"
         value={email}
         onChange={(e)=> setEmail(e.target.value)}
         />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password"
         placeholder="Password"
          value={password}
         onChange={(e)=> setPassword(e.target.value)}
         />
      </Form.Group>
     
      <Button variant="primary" type="submit">
        Submit
      </Button>
      <p>Don't Have An Account <Link to={"/"}>Please SignUp</Link> </p>
    </Form>
    </>
  )
}

export default Login;