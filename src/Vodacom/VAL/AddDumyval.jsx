import React, { useState, useEffect } from 'react';
import { Button, Input, Space, Select, message, Modal, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import useValidHook from './AddValidHook';
import useCategoryFetch from '../Category/CategoryHook';
import useValidityFetch from '../VAL/ValidHook';
import useGetopcodeHook from '../Operater/OpcodeHook';
import useChannelHook from '../Channel/GetHook';

const { Option } = Select;

const AddDumyValidty = () => {
  const [id, setId] = useState('');
  const [valid, setValid] = useState('');
  const [channel, setChannel] = useState(undefined);
  const [opcode, setOpcode] = useState(undefined);
  const [category, setCategory] = useState(undefined);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { categories = [], fetchCategories } = useCategoryFetch();
  const { updateValidity } = useValidHook();

  const {
    data: opcodes = [],
    fetchopData: fetchOpcodes,
  } = useGetopcodeHook();

  const {
    data: channelList = [],
    fetchchnlData,
  } = useChannelHook();

  useEffect(() => {
    fetchchnlData();
    fetchOpcodes();
  }, []);

  useEffect(() => {
    if (opcode && channel) {
      fetchCategories(opcode, channel);
    }
  }, [opcode, channel]);

  const handleSubmit = async () => {
    if (!id || !valid || !channel || !opcode || !category) {
      message.warning('Please fill all the fields');
      return;
    }

    const payload = {
      id: id,
      opCode: opcode,
      channel: channel,
      category: category,
      validity: valid,
    };

    setLoading(true);

    try {
      setTimeout(async () => {
        await updateValidity(payload);
        setLoading(false);
        setIsModalVisible(true);

        // Clear form
        setId('');
        setValid('');
        setChannel(undefined);
        setOpcode(undefined);
        setCategory(undefined);
      }, 1000);
    } catch (error) {
      setLoading(false);
      message.error('❌ Failed to add validity');
    }
  };

  const handleOk = () => {
    setIsModalVisible(false);
    navigate('/Dumyvalid');
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <div className="absolute inset-0 overflow-hidden top-10 left-45 py-4">
      <div className="flex items-center justify-between px-5">
        <h1 className="text-2xl font-bold py-2 mt-6">Add Validity</h1>
        <Button onClick={() => navigate('/Validity')}>Back to Validity</Button>
      </div>

      <Space
        wrap
        className="border-none shadow-2xl px-4 mx-4 rounded-2xl py-4 bg-white"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ID :</label>
          <Input
            placeholder="Enter ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
            style={{ width: 160 }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Channel :</label>
          <Select
            placeholder="Select Channel"
            value={channel}
            onChange={setChannel}
            style={{ width: 160 }}
          >
            {channelList.length ? (
              channelList.map((chnl) => (
                <Option key={chnl.id} value={chnl.channel}>
                  {chnl.channel}
                </Option>
              ))
            ) : (
              <Option disabled>No channels available</Option>
            )}
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">OpCode :</label>
          <Select
            placeholder="Select Opcode"
            value={opcode}
            onChange={setOpcode}
            style={{ width: 160 }}
          >
            {opcodes.length ? (
              opcodes.map((op) => (
                <Option key={op.id} value={op.opcode}>
                  {op.opcode}
                </Option>
              ))
            ) : (
              <Option disabled>No OPCODEs available</Option>
            )}
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category :</label>
          <Select
            placeholder="Select Category"
            value={category}
            onChange={setCategory}
            style={{ width: 160 }}
          >
            {categories.length ? (
              categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat}
                </Option>
              ))
            ) : (
              <Option disabled>No categories available</Option>
            )}
          </Select>
        </div>

 <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Validity :</label>
  <Input
    placeholder="Enter Validity"
    value={valid}
    onChange={(e) => setValid(e.target.value)}
    style={{ width: 160 }}
  />
</div>



        <div className="flex items-end">
          <Button type="primary" onClick={handleSubmit} disabled={loading} className='top-2.5'>
            {loading ? <Spin size="small" /> : 'Add'}
          </Button>
        </div>
      </Space>

      <Modal
        title="Success"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Close
          </Button>,
        ]}
      >
        <p>✅ Validity added successfully!</p>
      </Modal>
    </div>
  );
};

export default AddDumyValidty;
