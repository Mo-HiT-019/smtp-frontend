import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import api from "../services/axios";


const LogsPage = () => {
  const { recordId } = useParams();
  const [logs, setLogs] = useState([]);
  const [record, setRecord]=useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get(`/smtp/logs/record/${recordId}`);

        console.log("REs",res.data)
        
       
        setRecord(res.data.record);
        setLogs(res.data.logs);
        console.log("Heeeded",logs)
       
       

       
        
      } catch (err) {
        console.error('Failed to fetch logs', err);
      }
    };
    fetchLogs();
  }, [recordId]);

   
        if(record){
           console.log("record",record? record.name :"Not fou")
        }


   //console.log("One",logs[0].smtpRecord.name)
   //console.log("Record",record)


  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-gray-800 h-auto flex flex-col justify-start border-x-4 border-blue-700 p-4 rounded-lg justify-between mb-2">
          <h1 className="text-2xl font-semibold text-white mb-2">
          Logs for the record : <span className="text-blue-700">{record?.name}</span>
         </h1>
         <span className="text-white">From : {record?.fromEmail}</span>
         <span className="text-white">To : {record?.toEmail}</span>
        </div>
        

        {logs.length === 0 ? (
          <div className="text-center text-gray-600 mt-10">
            No logs found for this record.
          </div>
        ) : (
          <div className="grid gap-5">
            {logs.map((log) => (
              <div
                key={log.id}
                className={`rounded-lg border-l-4 shadow-md p-5 ${
                  log.success
                    ? 'bg-green-50 border-green-500'
                    : 'bg-red-50 border-red-500'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      log.success
                        ? 'bg-green-200 text-green-800'
                        : 'bg-red-200 text-red-800'
                    }`}
                  >
                    {log.success ? 'Success' : 'Failed'}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(log.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Status:</span>{' '}
                  {log.statusCode}
                </p>
                <p className="text-gray-700 mt-1">
                  <span className="font-semibold">Message:</span>{' '}
                  {log.message}
                </p>
                <p className="text-gray-700 mt-1">
                  <span className="font-semibold">User:</span>{' '}
                  {log.user?.email || 'N/A'}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LogsPage;
