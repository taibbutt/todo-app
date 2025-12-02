import React from 'react'
import Home from "./Home"
import { BrowserRouter,Router,Routes,Route } from 'react-router-dom'
import Create from './Create'
import Update from './Update'
const App = () => {
  return (
    <div>
      <Routes>
      <Route path='/' element={<Home />}></Route>
       <Route path='/create' element={<Create />}></Route>    
       <Route path='/update/:id' element={<Update/>}></Route>   
    </Routes>
     
    </div>
  )
}

export default App