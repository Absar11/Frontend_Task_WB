import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer({ categories = [] }) {
  return (
    <footer className="bg-blue-900 text-white mt-8">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {/* Filters */}
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold mb-3">Filters</h2>
          <ul className="space-y-1 text-sm flex flex-col sm:flex-wrap sm:flex-row sm:gap-4">
            <li>
              <a href="#" className="hover:underline">
                All
              </a>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <a href="#" className="hover:underline capitalize">
                  {cat}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs mt-4 sm:mt-auto">
            © {new Date().getFullYear()} WhatBytes
          </p>
        </div>

        {/* About Us */}
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold mb-3">About Us</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold mb-3">Follow Us</h2>
          <div className="flex flex-wrap gap-3 mt-2">
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600 flex items-center justify-center"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600 flex items-center justify-center"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600 flex items-center justify-center"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
