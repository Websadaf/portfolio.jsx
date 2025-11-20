import React from 'react'


function   Navbar() {
  return (
    
        <div>

<nav className="fixed top-0 w-full bg-red-50 shadow z-50 p-4 flex justify-between items-center">
<h1 className="text-2xl font-bold">My Portfolio</h1>
<ul className="hidden md:flex space-x-6 text-lg">
<a href ='./' className="hover:text-blue-600 cursor-pointer">Home</a>
<a href ='./Projects' className="hover:text-blue-600 cursor-pointer">Projects</a>
<a href ='./About' className="hover:text-blue-600 cursor-pointer">About</a>
<a href ='./Contact' className="hover:text-blue-600 cursor-pointer">Contact</a>
</ul>
</nav>
      
    </div> 
    
  )
}

export default Navbar
