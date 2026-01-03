import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Topnavbar() {
  return (
    <div >
      <Navbar bg="dark" data-bs-theme="dark" className='position-fixed' style={{width:"100%"}}>
        <Container>
          <Navbar.Brand href="#hero" style={{fontSize:"30px",fontWeight:"600"}}>Portfolio</Navbar.Brand>
          <Nav className="me-auto" style={{marginLeft:"500px"}}>
            <Nav.Link href="#hero">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>


          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}

export default Topnavbar
