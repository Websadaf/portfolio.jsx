

import { motion } from "framer-motion"

function Home() {
  return (

    <div>
 
    ``
<div className="flex flex-col bg-cyan-50 md:flex-row items-center justify-center p-10 pt-28">
<div className="md:w-1/2">
<motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold mb-4">
Hello, I'm Sadaf
</motion.h2>
<p className="text-lg text-gray-700 mb-6">
A Web Developer focused on building clean, responsive and user‑friendly web applications.
</p>
<button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
Download CV
</button>
</div>
    
  
<div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
<motion.img
src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyW2MAFrFnfa_bT1jSttLbmvfotJcqQyCCGg&s"
alt="Profile"
initial={{ scale: 0.8, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
className="rounded-full shadow-2xl w-72 h-72 object-cover border-4 border-white"
/>
</div>
    </div>
    </div>
    

  )
}

export default Home
