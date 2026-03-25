import React from 'react';

interface HistoryModalProps {
  data: any;
  onClose: () => void;
}

const HistoryModal = ({ data, onClose }: HistoryModalProps) => {
  if (!data) return null;

   return (
    <div className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-bold">User History Record</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">&times;</button>
        </div>

        {/* Table Container - with horizontal and vertical scroll */}
        <div className="flex-1 overflow-auto">
          {data?.data?.length > 0 ? (
            <table className='w-full border-collapse border border-gray-400 text-sm text-center'>
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className='px-6 py-3 font-medium border border-gray-300'>Book Title</th>
                  <th className='px-6 py-3 font-medium border border-gray-300'>Author-name</th>
                  <th className='px-6 py-3 font-medium border border-gray-300'>Description</th>
                  <th className='px-6 py-3 font-medium border border-gray-300'>Issued date</th>
                  <th className='px-6 py-3 font-medium border border-gray-300'>Returned date</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((urecord: any) => (
                  <tr key={urecord.id} className="hover:bg-gray-50">
                    <td className='px-6 py-3 border border-gray-300'>{urecord.book?.title}</td>
                    <td className='px-6 py-3 border border-gray-300'>{urecord.book?.authorname}</td>
                    <td className='px-6 py-3 border border-gray-300'>{urecord.book?.description}</td>
                    <td className='px-6 py-3 border border-gray-300'>{urecord.issued_date}</td>
                    <td className='px-6 py-3 border border-gray-300'>{urecord.return_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-10 text-gray-500">
              No records found for this user.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end border-t pt-4">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;
