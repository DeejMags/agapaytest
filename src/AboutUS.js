export default function AboutUs() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar / Header */}
      <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Placeholder for logo */}
          <div className="w-10 h-10 bg-purple-500 rounded-full"></div>
          <h1 className="text-2xl font-bold text-purple-700">Agapay</h1>
        </div>
        <nav className="space-x-6 text-gray-600 font-medium">
          <a href="#about" className="hover:text-purple-600">About Us</a>
          <a href="#contact" className="hover:text-purple-600">Contact</a>
        </nav>
      </header>

      {/* About Section */}
      <section
        id="about"
        className="flex flex-col md:flex-row items-center justify-between px-8 py-16"
      >
        {/* Text Content */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-3xl font-extrabold text-gray-800">About Us</h2>
          <p className="text-gray-600">
            Agapay is a platform that connects communities, recyclers, and sustainable businesses.
          </p>
          <p className="text-gray-600">
            Agapay is dedicated to connecting communities, recyclers, and sustainable
            businesses through technology — building a circular economy for everyone.
          </p>
        </div>

        {/* Image Placeholder */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <div className="w-80 h-56 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500">
            Image relating to About Us
          </div>
        </div>
      </section>

      {/* Footer / Scroll Section */}
      <footer className="w-full bg-gray-100 py-6 text-center">
        <p className="text-gray-500">© {new Date().getFullYear()} Agapay. All rights reserved.</p>
      </footer>
    </div>
  );
}
