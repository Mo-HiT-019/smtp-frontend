import { useState } from 'react';
import api from '../services/axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import DeleteIcon from './icons/DeleteIcon';


const SmtpList = ({ records }) => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this config?');
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/api/smtp/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        window.location.reload();
      } else {
        console.error('Failed to delete');
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleTest = async (id) => {
    try {
      toast.info('Sending test mail');
      const res = await api.get(`/smtp/test/${id}`);
      if (res.status === 200) {
        toast.success('The test mail has been sent successfully');
      } else {
        toast.error('Failed to send mail');
      }
    } catch (err) {
      toast.error('Error in sending test email');
      console.log(err);
    }
  };

  const handleView = (id) => {
    navigate(`/smtp/${id}`);
  };

  const handleLogs = (id) => {
    navigate(`/logs/${id}`);
  };


  const filteredRecords = records.filter((record) =>
    record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.fromEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.toEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.smtpHost.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);

  return (
    <div className="bg-white p-8 rounded-lg shadow-2xl mx-auto my-12 font-sans w-full">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">SMTP Configurations</h2>

   
      <div className="mb-4 flex justify-center">
        <input
          type="text"
          placeholder="Search SMTP..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); 
          }}
          className="border border-gray-300 rounded-lg p-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {currentRecords.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No SMTP records found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">To</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Host</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Port</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Secure</th>
                <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="p-4 whitespace-nowrap text-gray-900 font-medium">{record.name}</td>
                  <td className="p-4 whitespace-nowrap text-gray-700">{record.fromEmail}</td>
                  <td className="p-4 whitespace-nowrap text-gray-700">{record.toEmail}</td>
                  <td className="p-4 whitespace-nowrap text-gray-700">{record.smtpHost}</td>
                  <td className="p-4 whitespace-nowrap text-gray-700">{record.port}</td>
                  <td className="p-4 whitespace-nowrap text-gray-700">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.secure ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {record.secure ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleTest(record.id)}
                        className="bg-green-700 text-white rounded-lg p-1 px-3 hover:text-white hover:bg-black transition-colors duration-150 ease-in-out"
                      >
                        Test
                      </button>
                      <button
                        onClick={() => handleView(record.id)}
                        className="bg-blue-700 text-white rounded-lg p-1 px-3 hover:bg-blue-900 transition-colors duration-150"
                      >
                        View
                      </button>
                      
                      <button
                        onClick={() => handleLogs(record.id)}
                        className="bg-amber-600 text-white rounded-lg p-1 px-3 hover:bg-red-900 transition-colors duration-150"
                      >
                        Logs
                      </button>

                      <button
                        onClick={() => handleDelete(record.id)}
                        className=" text-red-600  hover:text-red-900 transition-colors duration-150"
                      >
                        <DeleteIcon/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className={`px-4 py-2 border rounded-lg ${currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white hover:bg-gray-100'}`}
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-4 py-2 border rounded-lg ${currentPage === idx + 1 ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'}`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className={`px-4 py-2 border rounded-lg ${currentPage === totalPages ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white hover:bg-gray-100'}`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SmtpList;
