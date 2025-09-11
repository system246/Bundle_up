// import React, { useEffect, useState } from 'react';
// import { Button, Tooltip, Modal } from 'antd';
// import { DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
// import useGetopcodeHook from './OpcodeHook';
// import useDeleteHook from './DeleteHook';
// import { useNavigate } from 'react-router-dom';

// const { confirm } = Modal;

// const OpCodeTable = () => {
//   const { data, loading, error, fetchopData } = useGetopcodeHook();
//   const { deleteSingle, deleteMany } = useDeleteHook();

//   const [selectedIds, setSelectedIds] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchopData();
//   }, []);

//   // Toggle single checkbox
//   const handleCheckboxChange = (id) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
//     );
//   };

//   // Confirm delete wrapper
//   const showConfirm = (title, onOk) => {
//     confirm({
//       title,
//       icon: <ExclamationCircleOutlined />,
//       okText: 'Yes',
//       okType: 'danger',
//       cancelText: 'No',
//       onOk,
//     });
//   };

//   // Handle bulk delete
//   const handleBulkDelete = async () => {
//     if (selectedIds.length === 0) return;
//     showConfirm(`Delete ${selectedIds.length} selected item(s)?`, async () => {
//       await deleteMany(selectedIds);
//       setSelectedIds([]);
//       fetchopData();
//     });
//   };

//   // Handle single delete
//   const handleSingleDelete = async (id) => {
//     showConfirm(`Delete item ${id}?`, async () => {
//       await deleteSingle(id);
//       fetchopData();
//     });
//   };

//   return (
//     <div className="absolute left-45 top-14 inset-0 px-5 border border-gray-200 rounded-xl m-2">
//       <div className="flex flex-col">

//         {/* Header Section */}
//         <div className="flex justify-between items-center text-black py-4 rounded-t-lg">
//           <h1 className="text-2xl text-[#0f1e1e]">OPCODE</h1>
//           <Button type="primary" onClick={() => navigate('/lm/AddOpcode')}>
//             Add OpCode
//           </Button>
//         </div>
//         <hr className="border-gray-200" />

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
//                   <th className="py-2 px-4 border-r text-center">Select</th>
//                   <th className="py-2 px-4 border-r">ID</th>
//                   <th className="py-2 px-4 border-r">OpCode</th>
//                   <th className="py-2 px-4 text-center">
//                     <Tooltip title="Delete Selected">
//                       <Button
//                         type="text"
//                         danger
//                         icon={<DeleteOutlined />}
//                         disabled={selectedIds.length === 0}
//                         onClick={handleBulkDelete}
//                       />
//                     </Tooltip>
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.length ? (
//                   data.map((item) => (
//                     <tr key={item.id} className="hover:bg-gray-100">
//                       {/* Checkbox */}
//                       <td className="py-2 px-4 border border-gray-200 text-center">
//                         <input
//                           type="checkbox"
//                           checked={selectedIds.includes(item.id)}
//                           onChange={() => handleCheckboxChange(item.id)}
//                         />
//                       </td>
//                       <td className="py-2 px-4 border border-gray-200 text-center">{item.id}</td>
//                       <td className="py-2 px-4 border border-gray-200 text-center">{item.opcode}</td>
//                       <td className="py-2 px-4 border border-gray-200 text-center">
//                         <Button
//                           type="text"
//                           danger
//                           icon={<DeleteOutlined />}
//                           onClick={() => handleSingleDelete(item.id)}
//                         />
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="4" className="py-4 text-center text-gray-500">
//                       No OpCodes Found
//                     </td>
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

// export default OpCodeTable;






// import React, { useEffect, useState } from 'react';
// import { Table, Spin, Alert, Button } from 'antd';
// import useGetHook from './OpcodeHook';
// import { useNavigate } from 'react-router-dom';

// const OpCodeTable = () => {
//   const { data, loading, error, fetchData } = useGetHook();
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const columns = [
//     {
//       title: 'ID',
//       dataIndex: 'id',
//       key: 'id',
//     },
//     {
//       title: 'OpCode',
//       dataIndex: 'opcode',
//       key: 'opcode',
//     },
//   ];

//   return (
//     <div className="absolute left-45 top-14 inset-0 px-5 border border-gray-200 rounded-xl m-2 bg-gray-100">
//       <div className="flex flex-col ">

//         {/* Header Section */}
//         <div className="flex justify-between items-center  text-black pr-6 py-1 rounded-t-lg ">
//           <h1 className="text-2xl text-[#0f1e1e]">OPCODE</h1>
//           <Button
//             onClick={() => navigate('/AddOpcode')}
//             className="bg-blue-600 text-indigo-600 font-semibold hover:bg-gray-200"
//           >
//             Add OpCode
//           </Button>
//         </div>

//         {/* Table Section */}
//         <div className="flex-1 mt-4  overflow-auto">
//           {/* <h2 className="text-xl font-semibold text-gray-700 underline mb-4">OpCode Table</h2> */}

//           {loading ? (
//             <Spin size="large" />
//           ) : error ? (
//             <Alert message="Error" description={error} type="error" showIcon />
//           ) : (
//             <Table
//               columns={columns}
//               dataSource={data}
//               rowKey="id"
//               bordered={false}
//               pagination={false}
//               components={{
//                 header: {
//                   cell: (props) => (
//                     <th
//                       {...props}
//                       className="!bg-zinc-300 !text-white !border !border-gray-300 !p-3"
//                     />
//                   ),
//                 },
//                 body: {
//                   row: (props) => (
//                     <tr
//                       {...props}
//                       className="border-b  border-gray-200 hover:bg-indigo-50"
//                     />
//                   ),
//                 },
//               }}
//             />
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default OpCodeTable;
    
import React, { useEffect, useState } from 'react';
import { Button, Table, Tooltip, Popconfirm } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import useGetopcodeHook from './OpcodeHook';
import useDeleteHook from './DeleteHook';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OpCodeTable = () => {
  const { data, loading, error, fetchopData } = useGetopcodeHook();
  const { deleteSingle, deleteMany } = useDeleteHook();

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchopData();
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
    fetchopData();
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
    fetchopData();
  };

  // Table columns
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      align: 'center',
    },
    {
      title: 'OpCode',
      dataIndex: 'opcode',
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
          title={`Delete item ${record.id}?`}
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
        <h1 className="text-2xl font-semibold text-[#0f1e1e]">OPCODE</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/lm/AddOpcode')}
        >
          Add OpCode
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

export default OpCodeTable;
