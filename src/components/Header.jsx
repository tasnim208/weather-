import React from 'react';
export default function Header(){
    const weather = {
        ville:"Bizerte",
        temperature:"45°c"
    }
    const styleBizerte={
        color:"white",
        backgroundColor:"pink",  
        boxShadow:"2px 2px 2px black"   
    }
    const styleSoussa={
        color:"white",
        backgroundColor:"green",  
        boxShadow:"2px 2px 2px black"   
    }
    return(
        <div>
      <h1>☀️My weather APP</h1>
      <h2 style={{color:"red"}}>📅14/10/2025</h2>
      <h3 style={weather.ville=== "Bizerte"?styleBizerte:styleSoussa}>{weather.ville}</h3>
    </div>
    );
}