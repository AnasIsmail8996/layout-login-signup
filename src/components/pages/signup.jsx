

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from "../../firebase";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
const SignUp = () => {
    
    const[email, setEmail]=useState("")
    const[password, setPassword]=useState("")
    const navigate = useNavigate();


  const handleSignUpUser=async(event)=>{
    event.preventDefault()
    try {
       const response= await createUserWithEmailAndPassword(auth, email, password)
      
      localStorage.setItem("uid", response.user.uid)
       navigate("./login");

    } catch (error) {
      console.log(error.message);
      
    }
  }
  return (
    <>
 <Form className='p-5' onClick={handleSignUpUser}>
  <h1> This is SignUp Page</h1>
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
      <p>Already Have An Account <Link to={"./login"}>Please Login</Link> </p>
    </Form>
    </>
  )
}

export default SignUp;