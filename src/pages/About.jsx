import React from 'react'
import img from '../assets/images/mypic.jpeg'

function About({data}) {
    
  return (
    <div style={style.aboutstyle} id="about">
        <div style={{backgroundColor:'#212529',width:'50%'}}>
            <div style={style.divs}>
                <h1 style={style.h1}>About</h1>
                <p style={style.p}>Design. Develop. Improve. Crafting scalable and efficient digital solutions with a strong focus
                     on clean architecture and thoughtful user experience. Blending logic, creativity, 
                     and continuous learning to build technology with purpose, precision, and real-world impact.</p>
            </div>
            <div style={{margin:'0 200px', gap:"5px"}}>
                <p style={style.p1} > Name:{data.name}</p>
                <p style={style.p1}>Qualification: {data.qualification}</p>
                <p style={style.p1}>Mail: {data.mail}</p>
                <p style={style.p1}>Mob: {data.mob}</p>
                <p style={style.p1}>Services: {data.services}</p>

            </div>
        </div>
        <div style={style.divspic}>
            <img src={img} alt=""  style={{height:"400 px",width:'350px',borderRadius:"50%",}} />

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

        
    },p1:{color:"white",
        marginTop:'5px',

        
    },
    divs:{
        margin:"50px 100px 20px 100px"
    }
,
    divspic:{
        margin:"10px 100px"
    }   
    ,
    h1:{
        color:'white'
    }
    

}