

import { motion } from "framer-motion"

function Projects() {
  return (
    <div>
  
      

<section className="p-10 bg-white" id="projects">
<h3 className="text-3xl font-bold text-center mb-8">My Projects</h3>


<div className="grid grid-cols-1 sm:grid-cols-2 flex-row lg:grid-cols-3 gap-8">
{[1,2,3].map((index) => (
<motion.div
key={index}
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
className="bg-gray-100 rounded-xl p-4 shadow hover:shadow-lg transition"
>
<img
src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3j-h09QD1N3bMN4FP5h02rb-L0x2GQAUhxA&s=Project+${index-1}`}
alt={`Project ${index[1]}`}

className="rounded-lg mb-4 w-full"

 />
<h4 className="text-xl font-bold mb-2">Project {index}</h4>
<p className="text-gray-700">A responsive project built with React + TailwindCSS.</p>
</motion.div>
))}
</div>


</section>
    </div>
  )
}

export default Projects
