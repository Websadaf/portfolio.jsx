
function Contact() {
  return (
    <div>
       
<section className="p-10 bg-gray-100" id="contact">
<h3 className="text-3xl font-bold text-center mb-6">Contact Me</h3>
<div className="max-w-xl mx-auto">
<form className="bg-white p-6 rounded-xl shadow space-y-4">
<input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
<input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
<textarea placeholder="Your Message" className="w-full p-3 border rounded h-32"></textarea>
<button className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
Send Message
</button>
</form>
</div>
</section>
    </div>
  )
}

export default Contact
