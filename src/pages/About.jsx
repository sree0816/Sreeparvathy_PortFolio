import React from 'react'

function About() {
  return (
    <div style={style.aboutstyle} id="about">
        <div style={{backgroundColor:'#212529',width:'50%'}}>
            <div style={style.divs}>
                <h1 style={style.h1}>About</h1>
                <p style={style.p}>Design. Develop. Improve. Crafting scalable and efficient digital solutions with a strong focus
                     on clean architecture and thoughtful user experience. Blending logic, creativity, 
                     and continuous learning to build technology with purpose, precision, and real-world impact.</p>
            </div>
        </div>
        <div style={style.divs}>

        </div>
      
    </div>
  )
}

export default About
const style={
    aboutstyle:{
        height:'500px',
        width:'100%',
        display:"flex",
        gap:'50px'
        
    },
    p:{color:"white",
        marginTop:'50px',

        
    },
    divs:{
        margin:"100px 100px"
    }
    ,
    h1:{
        color:'white'
    }
    

}