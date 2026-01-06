import React from 'react'
import { BiBorderRadius } from 'react-icons/bi';
import { CiMail } from "react-icons/ci";
import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


function Contact() {
  return (
    <div  id="contact" style={style.contactstyle}>
      <h1 style={style.h1}> Get in Touch..</h1>
      <div style={{display:"block",margin:"50px 15%",gap:"8%",height:"350px",}}>
        
      <div style={style.div2}>

        {/* <h3 style={{margin:"40px", textAlign:"center"}}>Contact</h3> */}
        <Form style={{margin:"40px 10%",width:"80%"}}>
          {/* <Form.Group className="mb-3" controlId="formBasicText">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Name" />
      </Form.Group> */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicText">
        <Form.Label>Message</Form.Label>
        <Form.Control type="email" placeholder="Message" />
      </Form.Group>
      <Button variant="primary" type="submit" style={{margin:"20px 40%"}}>
        Submit
      </Button>
    </Form>

      </div>
      <div style={style.div1}>
          <div ><a href="mailto:sreeparvathy0816@gmail.com"></a><CiMail style={{width:'100%',height:"60px",padding:"0 25%",}}/></div>
          <div ><FaLinkedin style={{width:'100%',height:"60px",padding:"0 25%"}}/></div>
          <div ><FaGithubSquare style={{width:'100%',height:"60px",padding:"0 25%"}}/></div>
        </div>
      </div>
    </div>
  )
}

export default Contact

const style={
  h1:{textAlign:'Center',
    color:"white",
    paddingTop:"30px"

  },
  contactstyle:{
    backgroundColor:"#212529",
    width:'100%',
    height:"600px",
    

  },

  div1:{
    height:"auto",
    width:"18%",
    backgroundColor:"white",borderRadius:"25px",display:"flex",textAlign:"center",margin:"30px 40% "
    
  },
  div2:{paddingTop:'40px',
    height:"100%",
    width:"60%",
    margin:" 10px 20%",
    backgroundColor:"white",
    borderRadius:"25px"

  }
}
