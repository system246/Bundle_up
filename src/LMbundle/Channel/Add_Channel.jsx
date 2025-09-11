import React, { useState } from "react";
import { Button, Input, Card, Form, message } from "antd";
import { PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import addChannelAPI from "./Add_ChannelHook";

const AddChannel = () => {
  const [channel, setChannel] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!channel.trim()) {
      message.warning("Please enter a channel");
      return;
    }

    const payload = { channel };
    setLoading(true);

    try {
      const result = await addChannelAPI(payload);
      setLoading(false);

      // Show full raw response as toast
      if (result.success) {
        message.success(`Channel added successfully: ${JSON.stringify(result.data)}`);
        setChannel("");
      } else {
        message.error(result.message || "Failed to add channel");
      }
    } catch (error) {
      console.error("API Error:", error);
      setLoading(false);
      message.error("An unexpected error occurred.");
    }
  };

  return (
    <div className="absolute md:left-45 top-14 inset-0 px-5 py-4 m-2 ">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Add Channel</h1>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/lm/Channel")}
            >
              Back
            </Button>
          </motion.div>
        </div>

        {/* Card with Form */}
        <Card className="shadow-md rounded-2xl">
          <Form layout="vertical" onFinish={handleSubmit}>
            <Form.Item label="Channel">
              <Input
                placeholder="Add Channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                htmlType="submit"
                loading={loading}
                block
              >
                Add Channel
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default AddChannel;
