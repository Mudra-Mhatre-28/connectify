import React from 'react';
import '../App.css';
import { Link, useNavigate } from 'react-router-dom';

export default function landingPage() {
  
  const router = useNavigate();
  return (

    
    <div>

      <div className='landingPageContainer'>
      <nav>
        <div className='navHeader'>
          <h2>
            Zoom
          </h2>
       </div>
       <div className='navLists'>
          <p onClick={()=>{
            router("/qwax")
          }}>
            Join as Guest
          </p>
          <p onClick={()=>{
            router("/auth")
          }}>
            Register!
          </p>
          <div onClick={()=>{
            router("/auth")
          }} role='button'>
            Login!
          </div>
       </div>
      </nav>

      <div className="landingMainContainer">
        <div>
          <h1> <span style={{color:"#FF9839"}}>Connect</span> with Your Loved Ones!</h1>
          <p>Cover a distance by Zoom</p>
          <div role='button'>
            <Link to={"/auth"}>Get Started!</Link>
          </div>
        </div>
        <div>
          <img src ="../src/assets/mobile.png" /> 
        </div>
      </div>

      </div>
    </div>
  )
}
