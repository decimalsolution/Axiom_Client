export default function ContactNewPage() {
  return (
   <main className=" pt-48 bg-[#020d1f] text-white min-h-screen px-4 md:px-10">


      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left Side - Info */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Let's Get in Touch</h1>
          <p className="text-lg mb-6">
            We will be happy to tell you more about what <span className="text-blue-500 font-semibold italic">we can do</span> for you.
          </p>
          <p className="text-sm mb-4">
            We'd love to connect with you and learn more about what we can build together. Tell us a few details and we’ll be in touch.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span>📧</span>
              <a href="mailto:connect@axiomsolinc.com" className="underline">
                connect@axiomsolinc.com
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <span>📞</span>
              <a href="tel:+13107073291" className="underline">
                (310) 707-3291
              </a>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form className="bg-[#04142c] p-8 rounded-xl space-y-6 shadow-lg">
          <div>
            <label className="block text-sm font-medium mb-1">Your Name*</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded bg-[#0a1d3b] border border-gray-600 text-white focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email*</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded bg-[#0a1d3b] border border-gray-600 text-white focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message*</label>
            <textarea
              className="w-full px-4 py-2 rounded bg-[#0a1d3b] border border-gray-600 text-white focus:outline-none focus:ring focus:ring-blue-500"
              rows={5}
              placeholder="Type your message"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
