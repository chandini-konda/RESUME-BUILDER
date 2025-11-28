import { Link } from 'react-router-dom';
import { FaPlus, FaList } from 'react-icons/fa';

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-2xl w-full mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Resume Builder
            </h1>
            <p className="text-lg text-gray-600">
              Create, manage, and preview your professional resumes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              to="/add"
              className="group bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/20 rounded-full p-4 mb-4 group-hover:scale-110 transition-transform">
                  <FaPlus className="text-3xl" />
                </div>
                <h2 className="text-xl font-semibold mb-2">Add New Resume</h2>
                <p className="text-blue-100 text-sm">
                  Create a new resume from scratch
                </p>
              </div>
            </Link>

            <Link
              to="/list"
              className="group bg-gradient-to-r from-purple-500 to-pink-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/20 rounded-full p-4 mb-4 group-hover:scale-110 transition-transform">
                  <FaList className="text-3xl" />
                </div>
                <h2 className="text-xl font-semibold mb-2">View All Resumes</h2>
                <p className="text-purple-100 text-sm">
                  Browse and manage your resumes
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;


