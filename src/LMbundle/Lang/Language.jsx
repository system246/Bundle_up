import React, { useState, useEffect } from "react";
import { Button, Select } from "antd";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import useLanguageHook from "./GetHook";
import useGetopcodeHook from "../Operater/OpcodeHook";
import useChannelHook from "../Channel/GetHook";

const { Option } = Select;

const Language = () => {
  const [opcode, setOpcode] = useState("");
  const [channel, setChannel] = useState("");

  const { data: opcodes = [], fetchopData } = useGetopcodeHook();
  const { data: channels = [], fetchchnlData } = useChannelHook();
  const { data: languages, loading, fetchLanguages } = useLanguageHook();

  useEffect(() => {
    fetchopData();
    fetchchnlData();
  }, []);

  const handleSubmit = async () => {
    const res = await fetchLanguages(opcode, channel);
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="absolute overflow-hidden top-14 border border-gray-200 rounded-xl m-2 bg-white px-5 inset-0 md:left-45">
      <div className="flex justify-between items-center py-2">
        <h1 className="text-2xl font-semibold py-2">Language</h1>
      </div>

      <hr className="border-gray-200" />

      <div className="flex justify-between pt-4 items-center">
        <div className="flex gap-4">
          <div>
            <label>OPCODE:</label>
            <Select
              value={opcode}
              onChange={setOpcode}
              style={{ width: 150 }}
              placeholder="Select OPCODE"
            >
              {opcodes.map((op) => (
                <Option key={op.id} value={op.opcode}>
                  {op.opcode}
                </Option>
              ))}
            </Select>
          </div>

          <div>
            <label>Channel:</label>
            <Select
              value={channel}
              onChange={setChannel}
              style={{ width: 150 }}
              placeholder="Select CHANNEL"
            >
              {channels.map((ch) => (
                <Option key={ch.id} value={ch.channel}>
                  {ch.channel}
                </Option>
              ))}
            </Select>
          </div>
        </div>

        <Button type="primary" onClick={handleSubmit} loading={loading}>
          Submit
        </Button>
      </div>

      {/* Custom Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2 text-center">ID</th>
              <th className="border px-4 py-2 text-center">Language</th>
            </tr>
          </thead>
          <tbody>
            {languages && languages.length > 0 ? (
              languages.map((lang, index) => (
                <tr key={lang.id || index}>
                  <td className="border px-4 py-2 text-center">{lang.id}</td>
                  <td className="border px-4 py-2 text-center">{lang.language}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="text-center py-4">
                  {loading ? "Loading..." : "No languages found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Language;
