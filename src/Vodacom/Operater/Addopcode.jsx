import React, { useState } from "react";
import { Button, Input, Card, Form } from "antd";
import { PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import addOpcodeAPI from "./AddopcodeHook";
import { toast } from "react-toastify";

const AddOpcode = () => {
  const [opcode, setOpcode] = useState("");
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!opcode || !id) {
      toast.warning("Please fill all the fields");
      return;
    }

    const payload = { id, opcode };
    setLoading(true);

    try {
      const result = await addOpcodeAPI(payload);
      setLoading(false);

      if (result.success) {
        toast.success("Opcode added successfully");
        setOpcode("");
        setId("");
      } else {
        toast.error(result.message || "Failed to add opcode");
      }
    } catch (error) {
      console.error("API Error:", error);
      setLoading(false);
      toast.error("An error occurred while adding the opcode.");
    }
  };

  return (
    <div className="absolute left-45 top-14 inset-0 px-5 py-5">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Add Opcode</h1>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/vodacom/Opcodes")}
            >
              Back
            </Button>
          </motion.div>
        </div>

        <Card className="shadow-md rounded-2xl">
          <Form layout="vertical">
            <Form.Item label="Opcode">
              <Input
                placeholder="Enter Opcode"
                value={opcode}
                onChange={(e) => setOpcode(e.target.value)}
              />
            </Form.Item>

            <Form.Item label="Opcode ID">
              <Input
                placeholder="Enter Opcode ID"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                loading={loading}
                onClick={handleSubmit}
                block
              >
                Add Opcode
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default AddOpcode;
