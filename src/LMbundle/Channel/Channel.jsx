// import React, { useEffect, useState } from 'react';
// import useGetHook from './GetHook';
// import { useNavigate } from 'react-router-dom';
// import { Button } from 'antd';

 
// const ChannelTable = () => {
//   const { data, loading, error, fetchchnlData } = useGetHook();
//   const navigate = useNavigate();
 
//   useEffect(() => {
//     fetchchnlData();
//   }, []);
 
//   return (
//     <div className="absolute left-45 top-14 inset-0 px-5 border border-gray-200 rounded-xl m-2 ">
//       <div className="flex flex-col">
 
//         {/* Header Section */}
//         <div className="flex justify-between items-center text-black  py-4 rounded-t-lg">
//           <h1 className="text-2xl text-[#0f1e1e]">Channel</h1>
//           <Button
//            type="primary"
//             onClick={() => navigate('/lm/AddChannel')}
//            >
//             Add Channel
//           </Button>
//         </div>

//         <hr className='border-gray-200'/>
 
//         {/* Table Section */}
//         <div className="mt-4 overflow-auto">
//           {loading ? (
//             <div className="text-center py-6 text-lg font-semibold">Loading...</div>
//           ) : error ? (
//             <div className="text-red-600 font-semibold">Error: {error}</div>
//           ) : (
//             <table className="min-w-full bg-white border border-gray-300 rounded">
//               <thead className="bg-gray-200 text-gray-800">
//                 <tr>
//                   <th className="py-2 px-4 border-r">ID</th>
//                   <th className="py-2 px-4">Channel</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.length ? (
//                   data.map((item) => (
//                     <tr key={item.id} className="hover:bg-gray-100">
//                       <td className="py-2 px-4 border border-gray-200 text-center">{item.id}</td>
//                       <td className="py-2 px-4 border border-gray-200 text-center">{item.channel}</td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="2" className="py-4 text-center text-gray-500">No Channels Found</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           )}
//         </div>
 
//       </div>
//     </div>
//   );
// };
 
// export default ChannelTable;

import React, { useEffect, useState } from 'react';
import { Button, Table, Tooltip, Popconfirm } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useGetHook from './GetHook';
import useDeleteHook from './DeleteHook';

const ChannelTable = () => {
  const { data, loading, error, fetchchnlData } = useGetHook();
  const { deleteSingle, deleteMany } = useDeleteHook();
  // const { deleteSingle, deleteMany } = useDeleteChannelHook();


  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchchnlData();
  }, []);

  // Bulk delete
  const handleBulkDelete = async () => {
    console.log("Bulk delete confirmed for IDs:", selectedRowKeys);
    const res = await deleteMany(selectedRowKeys);
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
    setSelectedRowKeys([]);
    fetchchnlData();
  };

  // Single delete
  const handleSingleDelete = async (id) => {
    console.log("Single delete confirmed for ID:", id);
    const res = await deleteSingle(id);
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
    fetchchnlData();
  };

  // AntD Table Columns
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      align: 'center',
    },
    {
      title: 'Channel',
      dataIndex: 'channel',
      align: 'center',
    },
    {
      title: (
        <Tooltip title="Delete Selected">
          <Popconfirm
            title={`Delete ${selectedRowKeys.length} selected item(s)?`}
            okText="Yes"
            cancelText="No"
            onConfirm={handleBulkDelete}
            disabled={selectedRowKeys.length === 0}
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
            />
          </Popconfirm>
        </Tooltip>
      ),
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Popconfirm
          title={`Delete channel ${record.id}?`}
          okText="Yes"
          cancelText="No"
          onConfirm={() => handleSingleDelete(record.id)}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
          />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div className="absolute md:left-45 top-14 inset-0 px-5 border border-gray-200 rounded-xl m-2">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl text-[#0f1e1e]">Channel</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/lm/AddChannel')}
        >
          Add Channel
        </Button>
      </div>

      {/* Error / Table */}
      {error ? (
        <div className="text-red-600 font-semibold">Error: {error}</div>
      ) : (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data}
          loading={loading}
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
          bordered
          pagination={{ pageSize: 8 }}
        />
      )}
    </div>
  );
};

export default ChannelTable;
