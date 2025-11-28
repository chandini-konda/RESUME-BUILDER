import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getResumeById } from '../services/api';
import { FaArrowLeft, FaDownload, FaEdit } from 'react-icons/fa';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function PreviewResume() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      const data = await getResumeById(id);
      setResume(data);
    } catch (error) {
      toast.error('Failed to fetch resume');
      console.error('Error fetching resume:', error);
      navigate('/list');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const element = document.getElementById('resume-content');
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
      });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${resume.fullName}_Resume.pdf`);
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download PDF');
      console.error('Error generating PDF:', error);
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading resume...</div>
      </div>
    );
  }

  if (!resume) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/list')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
            >
              <FaArrowLeft className="text-gray-600" />
              <span className="text-gray-600">Back to List</span>
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/edit/${id}`)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center gap-2"
              >
                <FaEdit /> Edit
              </button>
              <button
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <FaDownload /> {downloading ? 'Downloading...' : 'Download PDF'}
              </button>
            </div>
          </div>
        </div>

        <div id="resume-content" className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="border-b-2 border-gray-300 pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {resume.fullName}
            </h1>
            <div className="text-gray-600 space-y-1">
              <p>{resume.email}</p>
              <p>{resume.phone}</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {resume.summary}
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              Skills
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {resume.skills}
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              Education
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {resume.education}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              Experience
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {resume.experience}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreviewResume;


