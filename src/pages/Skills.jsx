import React from 'react'
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import ProgressBar from 'react-bootstrap/ProgressBar';
import { FaHtml5 } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import { SiDjango } from "react-icons/si";
import { IoLogoJavascript } from 'react-icons/io';
import { SiReactbootstrap } from 'react-icons/si';
import { FaReact } from "react-icons/fa";
import { FaGithub,FaGitAlt } from "react-icons/fa";


function Skills() {
  return (
    <div  id="skills" style={style.skillstyle}>
      <h1 style={style.h1}>Skills</h1>
      <div style={style.carddiv}>
          <Row xs={1} md={4} className="g-4">
      
        <Col >
          <Card>
            <FaHtml5 style={style.cardimage} />

            <Card.Body>
              <Card.Title>HTML</Card.Title>
              <Card.Text>
                <ProgressBar animated now={80}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < FaPython style={style.cardimage} />

            <Card.Body>
              <Card.Title>Python</Card.Title>
              <Card.Text>
                <ProgressBar animated now={85}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < FaCss3Alt style={style.cardimage} />

            <Card.Body>
              <Card.Title>CSS</Card.Title>
              <Card.Text>
                <ProgressBar animated now={85}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < DiMysql style={style.cardimage} />

            <Card.Body>
              <Card.Title>SQL</Card.Title>
              <Card.Text>
                <ProgressBar animated now={75}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        

        

      
     
    </Row>
    <Row xs={1} md={4} className="g-4" style={style.rowstyle}>
      
        <Col >
          <Card>
            <SiDjango style={style.cardimage} />

            <Card.Body>
              <Card.Title>Django</Card.Title>
              <Card.Text>
                <ProgressBar animated now={70}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < IoLogoJavascript style={style.cardimage} />

            <Card.Body>
              <Card.Title>Javascript</Card.Title>
              <Card.Text>
                <ProgressBar animated now={65}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < SiReactbootstrap style={style.cardimage} />

            <Card.Body>
              <Card.Title>Bootstrap</Card.Title>
              <Card.Text>
                <ProgressBar animated now={90}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            < FaReact style={style.cardimage} />

            <Card.Body>
              <Card.Title>React</Card.Title>
              <Card.Text>
                <ProgressBar animated now={55}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        

        

      
     
    </Row>


    <Row xs={1} md={4} className="g-4" style={style.rowstyle}>
      
        <Col >
          <Card>
            <FaGitAlt style={style.cardimage} />

            <Card.Body>
              <Card.Title>Git</Card.Title>
              <Card.Text>
                <ProgressBar animated now={70}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col >
          <Card>
            <FaGithub style={style.cardimage} />

            <Card.Body>
              <Card.Title>Github</Card.Title>
              <Card.Text>
                <ProgressBar animated now={80}/>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>


        

        

      
     
    </Row>
      </div>
    </div>
  )
}

export default Skills

const style={
  skillstyle:{
    width:"100%",
    height:"800px",
    backgroundColor:"#212529",
    padding:"40px",
    margin:"10px",
    textAlign:"center"

  },

  h1:{
    color:'white',

  },
  carddiv:{
    marginTop:"40px",

  },

  cardimage:{
    height:"50px",
    width:"50%",
    margin:"10px 25%"
  },
  rowstyle:{marginTop:"30px"}
}
