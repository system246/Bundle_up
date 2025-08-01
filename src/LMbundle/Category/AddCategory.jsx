import React, { useState, useEffect } from 'react';
import {
  Button,
  Select,
  Input,
  Spin,
  Typography,
  Modal,
  message,
  Card,
  Form,
} from 'antd';
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from 'react-router-dom';
import addCategoryAPI from './addCategoryHook';
import useGetopcodeHook from '../Operater/OpcodeHook';
import useChannelHook from '../Channel/GetHook';

const { Title } = Typography;
const { Option } = Select;

const AddCategory = () => {
  const [formData, setFormData] = useState({
    opcode: '',
    channel: '',
    category: '',
  });

  const [ui, setUi] = useState({
    loading: false,
    modalVisible: false,
    modalSuccess: false,
    modalMessage: '',
  });

  const navigate = useNavigate();

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const {
    data: opcodes = [],
    loading: loadingOpcodes,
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

  const handleAdd = async () => {
    const { opcode, channel, category } = formData;

    if (!opcode || !channel || !category) {
      message.warning('Please fill all fields.');
      return;
    }

    setUi((prev) => ({ ...prev, loading: true }));

    const res = await addCategoryAPI({
      id: '', // removed Cat ID
      opCode: opcode,
      channel,
      category,
    });

    // Show toast notification immediately
    if (res.success) {
      message.success('Category added successfully!');
    } else {
      message.error(res.message || 'Failed to add category.');
    }

    // Show modal to confirm navigation
    setUi({
      loading: false,
      modalVisible: true,
      modalSuccess: res.success,
      modalMessage:
        res.message ||
        (res.success
          ? 'Category added successfully!'
          : 'Failed to add category.'),
    });
  };

  const handleModalClose = () => {
    setUi((prev) => ({ ...prev, modalVisible: false }));
    if (ui.modalSuccess) {
      navigate('/lm/category');
    }
  };

  const { opcode, channel, category } = formData;

  return (
    <div className="absolute top-14 px-2  rounded-md m-2 inset-0 left-[180px]     overflow-x-hidden overflow-y-auto">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <Title level={3} className="!mb-0">Add Category</Title>
          <Button onClick={() => navigate('/lm/category')}>
            <ArrowLeftOutlined /> Back
          </Button>
        </div>

        <Card className="shadow-md rounded-2xl">
          <Form layout="vertical">
            <Form.Item label="Category">
              <Input
                placeholder="Enter Category Name"
                value={category}
                onChange={(e) => handleChange('category', e.target.value)}
              />
            </Form.Item>

            <Form.Item label="Channel">
              <Select
                showSearch
                value={channel}
                placeholder="Select or type CHANNEL"
                onChange={(value) => handleChange('channel', value)}
                allowClear
              >
                {channelList.map((item) => (
                  <Option key={item.id} value={item.channel}>
                    {item.channel}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item label="OpCode">
              <Select
                placeholder="Select OpCode"
                value={opcode}
                onChange={(v) => handleChange('opcode', v)}
                loading={loadingOpcodes}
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
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                onClick={handleAdd}
                disabled={ui.loading}
                block
              >
                {ui.loading ? <Spin size="small" /> : 'Add Category'}
              </Button>
            </Form.Item>
          </Form>
        </Card>

        <Modal
          open={ui.modalVisible}
          title={ui.modalSuccess ? 'Success' : 'Done'}
          onOk={handleModalClose}
          onCancel={handleModalClose}
          okText={ui.modalSuccess ? 'Go to Categories' : 'OK'}
          cancelButtonProps={{ style: { display: 'none' } }}
        >
          <p>{ui.modalMessage}</p>
        </Modal>
      </div>
    </div>
  );
};

export default AddCategory;
