import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/axios';
import Header from '../components/Header';

const SmtpView = () => {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        const res = await api.get(`/smtp/${id}?withUser=true`);
        setRecord(res.data);
      } catch (err) {
        console.error('Failed to fetch record', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecord();
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!record) return <p className="p-4">SMTP record not found.</p>;

  return (
  <div>
    <Header />
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="p-8 sm:p-10">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6 border-b-2 border-gray-200 pb-4">
            SMTP Record Details
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-lg text-gray-700">
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">Name:</strong>
              <span className="mt-1 text-gray-600">{record.name}</span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">From:</strong>
              <span className="mt-1 text-gray-600">{record.fromEmail}</span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">To:</strong>
              <span className="mt-1 text-gray-600">{record.toEmail}</span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">SMTP Host:</strong>
              <span className="mt-1 text-gray-600">{record.smtpHost}</span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">Port:</strong>
              <span className="mt-1 text-gray-600">{record.port}</span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">Secure:</strong>
              <span
                className={`mt-1 font-medium ${
                  record.secure ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {record.secure ? 'Yes' : 'No'}
              </span>
            </li>
            <li className="flex flex-col">
              <strong className="font-semibold text-gray-900">Created At:</strong>
              <span className="mt-1 text-gray-600">
                {new Date(record.createdAt).toLocaleString()}
              </span>
            </li>
          </ul>
          {record.user && (
            <div className="mt-8 pt-6 border-t-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">User Details</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-lg text-gray-700">
                <li className="flex flex-col">
                  <strong className="font-semibold text-gray-900">Created By:</strong>
                  <span className="mt-1 text-gray-600">{record.user.name}</span>
                </li>
                <li className="flex flex-col">
                  <strong className="font-semibold text-gray-900">User Email:</strong>
                  <span className="mt-1 text-gray-600">{record.user.email}</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);
};

export default SmtpView;
