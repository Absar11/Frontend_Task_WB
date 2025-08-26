import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer({ categories = [] }) {
  return (
    <footer className="bg-blue-900 text-white mt-8">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Filters */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Filters</h2>
          <ul className="space-y-1 text-sm">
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
          <p className="text-xs mt-4">© {new Date().getFullYear()} WhatBytes</p>
        </div>

        {/* About Us */}
        <div>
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
        <div>
          <h2 className="text-lg font-semibold mb-3">Follow Us</h2>
          <div className="flex space-x-4">
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-blue-700 p-2 rounded-full hover:bg-blue-600"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
