import React from 'react'

const Hero = ({heroname}) => {
    if (heroname==='Joker') {

        throw new Error("Not a Hero");
        
        
    }
  return (
    <div>
      <h4>{heroname}</h4>
      {/* They not fully crashed app, thats are using Error handling. Check file name ErrorBoundary.js */}
    </div>
  )
}

export default Hero
