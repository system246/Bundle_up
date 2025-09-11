import React, { useState, useEffect } from "react";
import { Table, Button, Select,Modal} from "antd";

import { PlusOutlined } from "@ant-design/icons";
import { toast, ToastContainer } from "react-toastify";

import { useNavigate } from "react-router-dom";

// Hooks
import useAxios from "./Getdata";
import useUpdtFlagchnl from "./update_flag_Chnl";
import useGetopcodeHook from "../Operater/OpcodeHook";
import useChannelHook from "../Channel/GetHook";

// Components
import AddBundleModal from "./Add_New_Row";
import EditBundleModal from "./EditBundleModal";

const { Option } = Select;

const Dasbrd = () => {
  const {
    data = [],
    loading,
    error,
    refetch,
    setFilters,
    setCurrentPage,
    setPageSize,
    currentPage,
    pageSize,
     totalPages,
    totalElements
  } = useAxios();
  const { updateData: updateFlags } = useUpdtFlagchnl();
  const { data: opcodes = [], fetchopData } = useGetopcodeHook();
  const { data: channels = [], fetchchnlData } = useChannelHook();
  const navigate = useNavigate();

const [languageModalVisible, setLanguageModalVisible] = useState(false);
const [selectedTranslations, setSelectedTranslations] = useState([]);


  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedChannels, setSelectedChannels] = useState([]);
  const [flagLoading, setFlagLoading] = useState(false);
  const [addBundleModalVisible, setAddBundleModalVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [selectedOpcode, setSelectedOpcode] = useState("");
  const [selectedFlag, setSelectedFlag] = useState("");
  const [selectedBundle, setSelectedBundle] = useState(null);


  // --------------------------hardcoded data---------------

  const sampleTranslations = [
  {
    languageCode: "us",
    bundleName: "Unlimited 7D",
    bundleDescription: "Unlimited internet access",
    bundleDetailsDescription: "Valid for 7 days, terms apply",
  },
  {
    languageCode: "sw",
    bundleName: "Intaneti Isiyo na Kikomo",
    bundleDescription: "Intaneti bila mipaka kwa siku 7",
    bundleDetailsDescription: "Inatumika nchi nzima, masharti yatatumika",
  },
  {
    languageCode: "hi",
    bundleName: "अनलिमिटेड डेटा 7D",
    bundleDescription: "7 दिनों के लिए अनलिमिटेड इंटरनेट उपयोग",
    bundleDetailsDescription: "संपूर्ण देश में वैध, नियम और शर्तें लागू",
  },
];

  // --------------------------hardcoded data---------------

  // Fetch Channels & Opcodes on mount
  useEffect(() => {
    fetchchnlData();
    fetchopData();
    refetch();
  }, []);

  // Update filters whenever Opcode or Flag changes
  useEffect(() => {
    const filters = {};
    if (selectedOpcode) filters.opcode = selectedOpcode;
    if (selectedFlag) filters.flag = selectedFlag;
    setFilters(filters);
    // refetch();
  }, [selectedOpcode, selectedFlag]);

  // Handle flag update
//   const handleFlagUpdate = async () => {
//   if (!selectedRowKeys.length) {
//     toast.warning("Please select at least one row.");
//     return;
//   }

//   // Prepare only flag update payload
//   const selectedItems = data
//     .filter((item) => selectedRowKeys.includes(item.id))
//     .map((item) => ({
//       bundleId: item.bundleId,
//       flag: item.flag === "INACTIVE" ? "ACTIVE" : "INACTIVE"
//     }));

//   try {
//     setFlagLoading(true);
//     await updateFlags(selectedItems);
//     toast.success("Flags updated successfully!");
//     setSelectedRowKeys([]);
//     refetch();
//   } catch (error) {
//     console.error(error);
//     toast.error("Flag update failed.");
//   } finally {
//     setFlagLoading(false);
//   }
// };

const handleFlagUpdate = async () => {
  if (!selectedRowKeys.length) {
    toast.warning("Please select at least one row.");
    return;
  }

  const selectedItems = data
    .filter((item) => selectedRowKeys.includes(item.id))
    .map((item) => ({
      bundleId: item.bundleId,
      flag: item.flag === "INACTIVE" ? "ACTIVE" : "INACTIVE",
      channels: Array.isArray(item.channel) ? item.channel : []  // <-- include existing channels
    }));

  try {
    setFlagLoading(true);
    await updateFlags(selectedItems);
    toast.success("Flags updated successfully!");
    setSelectedRowKeys([]);
    refetch();
  } catch (error) {
    console.error(error);
    toast.error("Flag update failed.");
  } finally {
    setFlagLoading(false);
  }
};
// -------------------------------------------------------

const openLanguageModal = () => {
  setSelectedTranslations(sampleTranslations);
  setLanguageModalVisible(true);
};
// -------------------------------------------------------

// const openLanguageModal = (translations) => {
//   setSelectedTranslations(translations || []);
//   setLanguageModalVisible(true);
// };



// const handleChannelUpdate = async () => {
//   if (!selectedRowKeys.length) {
//     toast.warning("Please select at least one row.");
//     return;
//   }
//   if (!selectedChannels.length) {
//     toast.warning("Please select at least one channel.");
//     return;
//   }

//   const selectedItems = data
//     .filter((item) => selectedRowKeys.includes(item.id))
//     .map((item) => ({
//       bundleId: item.bundleId,
//       channels: selectedChannels
//     }));

//   try {
//     setFlagLoading(true);
//     await updateFlags(selectedItems); // <-- If you have a different API for channel update, call that instead
//     toast.success("Channels updated successfully!");
//     setSelectedRowKeys([]);
//     setSelectedChannels([]);
//     refetch();
//   } catch (error) {
//     console.error(error);
//     toast.error("Channel update failed.");
//   } finally {
//     setFlagLoading(false);
//   }
// };

const handleChannelUpdate = async () => {
  if (!selectedRowKeys.length) {
    toast.warning("Please select at least one row.");
    return;
  }
  if (!selectedChannels.length) {
    toast.warning("Please select at least one channel.");
    return;
  }

  const selectedItems = data
    .filter((item) => selectedRowKeys.includes(item.id))
    .map((item) => ({
      bundleId: item.bundleId,
      channels: selectedChannels,
      flag: item.flag   // <-- keep previous flag as is
    }));

  try {
    setFlagLoading(true);
    await updateFlags(selectedItems);
    toast.success("Channels updated successfully!");
    setSelectedRowKeys([]);
    setSelectedChannels([]);
    refetch();
  } catch (error) {
    console.error(error);
    toast.error("Channel update failed.");
  } finally {
    setFlagLoading(false);
  }
};

  const openEditModal = (record) => {
    setSelectedBundle(record);
    setEditVisible(true);
  };

  const fetchDataAgain = () => {
    refetch();
    setEditVisible(false);
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Bundle ID", dataIndex: "bundleId" },
    { title: "Bundle Name", dataIndex: "bundleName" },
    { title: "Amount", dataIndex: "amount" },
    { title: "Bundle Description", dataIndex: "bundleDescription" },
    {
      title: "Bundle Detail Description",
      dataIndex: "bundleDetailsDescription",
    },
    { title: "Currency", dataIndex: "currency" },
    {
      title: "Channel",
      dataIndex: "channel",
      render: (channel) =>
        Array.isArray(channel) ? channel.join(", ") : channel || "N/A",
    },
    { title: "Category", dataIndex: "category" },
    { title: "Operator Code", dataIndex: "opCode" },
    { title: "Validity", dataIndex: "validity" },
    {
      title: "Flag",
      dataIndex: "flag",
      render: (flag) => (
        <span
          style={{
            backgroundColor:
              flag === "ACTIVE"
                ? "#4CAF50"
                : flag === "INACTIVE"
                ? "#FF9800"
                : "#f44336",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: "4px",
          }}
        >
          {flag || "N/A"}
        </span>
      ),
    },
    {
      title: "Actions",
      fixed: "right",
      render: (_, record) => (
        <Button onClick={() => openEditModal(record)}>Edit</Button>
      ),
    },
    {
        title: "Language",
        fixed: "right",
        render: (_, record) => (
        <Button type="primary" onClick={openLanguageModal}>
        Test Modal
      </Button>

  ),
}

  ];

  if (error) {
    return (
      <div className="p-6 text-red-500">
        <p>Error: {error.message || "Failed to load data."}</p>
        <Button type="primary" onClick={refetch} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="absolute top-14 px-3 m-2 inset-0 md:left-[180px] fonts rounded-lg border border-gray-200 overflow-x-hidden overflow-y-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between py-4 px-2 bg-white">
        <h1 className="fonts text-2xl font-semibold">BUNDLE</h1>
        <Button
          type="primary"
          onClick={() => navigate("/lm/DashTable")}
          loading={loading}
        >
          Advance search
        </Button>
      </div>
      <hr className="border border-gray-200" />

      <div className="px-2 mt-2 rounded-lg">
        {/* Filters & Actions */}
        <div className="sticky top-0 z-30 bg-white pb-2 space-y-3">
          <div className="flex flex-col md:flex-row justify-between py-3 items-start md:items-center gap-4">
            <div className="flex flex-wrap border-b border-gray-300 items-center gap-3">
              <label className="font-semibold text-md">Filter by Opcode:</label>
              <Select
                value={selectedOpcode || ""}
                onChange={(v) => {
                  setSelectedOpcode(v || "");
                  setSelectedFlag("");
                  toast.info(
                    v ? `Opcode filter applied: ${v}` : "Opcode filter All",
                    {
                      autoClose: 2000,
                    }
                  );
                }}
                style={{ width: 90 }}
                placeholder="ALL"
                allowClear
                bordered={false}
                className="text-black font-bold text-md"
              >
                <Option value="">ALL</Option>
                {opcodes.map((op) => (
                  <Option key={op.id} value={op.opcode}>
                    {op.opcode}
                  </Option>
                ))}
              </Select>

              <span className="text-md text-[#0f1e1e] font-medium">
                & Status:
              </span>
              <Select
                style={{ width: 100 }}
                value={selectedFlag || ""}
                onChange={(v) => {
                  setSelectedFlag(v || "");
                  toast.success(
                    v ? `Status filter applied: ${v}` : "Status filter cleared",
                    { autoClose: 2000 }
                  );
                }}
                allowClear
                bordered={false}
                className="text-black font-bold text-md"
              >
                <Option value="">(Act/InActive)</Option>
                <Option value="ACTIVE">(ACTIVE)</Option>
                <Option value="INACTIVE">(INACTIVE)</Option>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Button
                type="primary"
                loading={flagLoading}
                onClick={handleFlagUpdate}
              >
                Active/InActive
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setAddBundleModalVisible(true)}
              >
                Add Bundle
              </Button>
            </div>
          </div>

          {/* Channel Selector if rows selected */}
         {selectedRowKeys.length > 0 && (
  <div className="flex items-center gap-3 bg-red-100 border  border-red-300 p-3 rounded-md">
    <label className="text-black font-medium text-md whitespace-nowrap">
      Add Channel:
    </label>
          <div className="flex justify-between  items-center w-full">
             <Select
                mode="multiple"
                allowClear
                placeholder="Choose channels"
                style={{ width: 200 }}
                value={selectedChannels}
                onChange={setSelectedChannels}
              >
                <Option value="All">All</Option>
                {channels.map((item) => (
                  <Option key={item.id} value={item.channel}>
                    {item.channel}
                  </Option>
                ))}
              </Select>

    {/* New Button for Channel Update */}
          <Button
            type="primary"
            loading={flagLoading}
            onClick={handleChannelUpdate}
          >
            Update Channel
          </Button>
          </div>
  </div>
)}

        </div>

        {/* Table */}
        <Table
          className="fonts"
          size="small"
          bordered
          loading={loading}
          dataSource={data}
          columns={columns}
          rowKey="id"
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
          pagination={{
            // defaultPageSize: 50,
          total: totalElements,        // <-- use backend value
            current: currentPage,        // <-- add this (your state)
            pageSize: pageSize,
            showSizeChanger: true,
            pageSizeOptions: ["60", "50", "180"],
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            }
          }}
          scroll={{ x: "max-content" }}
        />
      </div>

      {/* Modals */}
      <EditBundleModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        onSuccess={fetchDataAgain}
        initialData={selectedBundle}
      />

      {/* <Modal
  title="Bundle Translations"
  visible={languageModalVisible}
  onCancel={() => setLanguageModalVisible(false)}
  footer={null}
  width={700}
>
  <Table
    dataSource={selectedTranslations}
    rowKey={(item) => item.languageCode}
    pagination={false}
    bordered
    columns={[
      { title: "Language", dataIndex: "languageCode" },
      { title: "Bundle Name", dataIndex: "bundleName" },
      { title: "Description", dataIndex: "bundleDescription" },
      { title: "Details", dataIndex: "bundleDetailsDescription" },
    ]}
  />
</Modal> */}
<Modal
  title="Bundles"
  visible={languageModalVisible}
  onCancel={() => setLanguageModalVisible(false)}
  footer={null}
  width={700}
>
  <Table
    dataSource={selectedTranslations}
    rowKey={(item) => item.languageCode}
    pagination={false}
    bordered
    columns={[
      { title: "Language", dataIndex: "languageCode" },
      { title: "Bundle Name", dataIndex: "bundleName" },
      { title: "Description", dataIndex: "bundleDescription" },
      { title: "Details", dataIndex: "bundleDetailsDescription" },
    ]}
  />
</Modal>


      
      <AddBundleModal
        visible={addBundleModalVisible}
        onClose={() => setAddBundleModalVisible(false)}
        onSuccess={refetch}
      />
      <ToastContainer />
    </div>
  );
};

export default Dasbrd;
