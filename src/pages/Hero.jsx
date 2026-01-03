import React from 'react'
import bg from '../assets/images/heroimage.jpeg'

function Hero() {
    const name="Sreeparvathy"
  return (
    <div  id="hero" style={style.herostyle}>
      <div style={style.herotext}>
        <h1 style={style.h1}>Hi, I'm {name}</h1>
        <h4 style={{color:'white',marginTop:"30px",fontSize:'40px'}}>Python Full Stack Developer</h4>
      </div>
    </div>
  )
}

export default Hero

const style={
    herostyle:{
        height:"500px",
        width:'100%',
        backgroundPosition:"center",
        backgroundImage:`url(${bg})`,
        backgroundSize:"cover"

    },
    h1:{
        color:'white',
        fontSize:'80px',
        fontWeight:"500"

    },
    herotext:{textAlign:'center',
        padding:"100px 25%",
       
    }
}
