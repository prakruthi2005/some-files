import React  from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Index from './Index'
import Home from './Home'
import Content from './Content'
import About from './About'
import './App.css'

function App() {
  return(
    <div><h1>This is App File</h1>
        <BrowserRouter>
        <Routes>
          <Route path='/'element={<Index/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/content' element={<Content/>}/>
          <Route path='/about' element={<About/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App
