import React from 'react'

function Home() {
  return (
    <div>
      <h1>This is a Home Page</h1>
      <button onClick ={()=>console.log("Home page button is clicked")}>Click Me </button>
    </div>
  )
}

export default Home
