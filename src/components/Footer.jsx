// components/Footer.jsx
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-indigo-600 rounded-md flex items-center justify-center text-white font-bold text-lg">
                C
              </div>
              <span className="ml-2 text-xl font-bold">CivicAI Action Hub</span>
            </div>
            <p className="mt-4 text-gray-300 max-w-md">
              A student-driven AI platform that turns local data into real
              community change.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Connect
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="https://github.com/henrygagnier/CAC" className="text-gray-300 hover:text-white">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} CivicAI Action Hub. All rights
            reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
