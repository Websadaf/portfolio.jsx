
import Navbar from './portolio/component-1/navbar'
import Footer from './portolio/component-1/footer'
import Home from './portolio/component-1/ui-1/Home'
import Projects from './portolio/component-1/ui-1/projects'
import About from './portolio/component-1/ui-1/about'
import Contact from './portolio/component-1/ui-1/Contact'

// import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {
  return(
    <>
    
<Navbar />
<Home />
{/* 
 <Routes> 
   <Route path="/"  element = {<Home/>}/>
  <Route path="/About" element = {<About/>} />
   <Route path="/Project"  element = {<Projects/>} />
  <Route path="/Contacts" element = {<Contact/>} />


 </Routes> */}
<About />
<Projects />
<Contact />
<Footer />
     



  </>
  )
  
}



export default App
