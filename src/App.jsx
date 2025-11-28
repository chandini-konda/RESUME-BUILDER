import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import AddResume from './pages/AddResume';
import ResumeList from './pages/ResumeList';
import EditResume from './pages/EditResume';
import PreviewResume from './pages/PreviewResume';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddResume />} />
          <Route path="/list" element={<ResumeList />} />
          <Route path="/edit/:id" element={<EditResume />} />
          <Route path="/preview/:id" element={<PreviewResume />} />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
}

export default App;


