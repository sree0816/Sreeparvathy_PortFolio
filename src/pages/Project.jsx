import React from 'react'
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Tab from 'react-bootstrap/Tab';
import Button from 'react-bootstrap/Button';


function Project({d1}) {
  return (
    <div id="projects" style={style.projectstyle}>
      <h1 style={{ marginTop: "30px", textAlign: "center", color: "white" }}>Projects</h1>
      <div style={{ margin: '100px 200px' }}>
        <Tab.Container id="list-group-tabs-example" defaultActiveKey="#link1">
          <Row>
            <Col sm={4}>
              <ListGroup style={{ gap: '10px' }}>
                <ListGroup.Item action href="#link1">
                  PhishDetector
                </ListGroup.Item>
                <ListGroup.Item action href="#link2">
                  CloudFeast
                </ListGroup.Item>
                <ListGroup.Item action href="#link3">
                  Helpdesk Management System
                </ListGroup.Item>
                <ListGroup.Item action href="#link4">
                  Personal Portfolio
                </ListGroup.Item>
                <ListGroup.Item action href="#link5">
                  UrbanFix
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col sm={8}>
              <Tab.Content >
                <Tab.Pane eventKey="#link1" style={{ color: "white",marginLeft:"50px" }}>
                  <div><h3 style={{marginBottom:"30px"}}>{d1[0]}</h3>

                   {d1.PhishDetector}</div>
                </Tab.Pane>
                <Tab.Pane eventKey="#link2" style={{ color: "white",marginLeft:"50px" }}>
                  <div><h3 style={{marginBottom:"30px"}}>Cloudfeast – Frontend Web Development Project</h3>
{d1.CloudFeast}                    </div>
                </Tab.Pane>
                <Tab.Pane eventKey="#link3" style={{ color: "white",marginLeft:"50px" }}>
                  <div><h3 style={{marginBottom:"30px"}}>Helpdesk Management System – Django Web Application</h3>
{d1.Helpdesk}</div>
                </Tab.Pane>
                <Tab.Pane eventKey="#link4" style={{ color: "white",marginLeft:"50px" }}>
                  <div><h3 style={{marginBottom:"30px"}}>React Portfolio – Personal Portfolio Website</h3>
                  {d1.Portfolio}

</div>                </Tab.Pane>
                <Tab.Pane eventKey="#link5" style={{ color: "white",marginLeft:"50px" }}>
                  <div><h3 style={{marginBottom:"30px"}}>UrbanFix – Civic Issue Management Platform</h3>
{d1.UrbanFix}
</div>                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </div>
      <Button variant="primary"  style={{margin:"20px 40%"}} href="https://github.com/sree0816">
        View More - go to Github
      </Button>
      <hr  style={{color:"white"}}/>
    </div>
  )
}

export default Project

const style = {
  projectstyle: {
    height: "600px",
    width: "100%",
    backgroundColor: "#212529", marginTop: "40px",
  }
}
