import { useState } from "react";

const useGetHook = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLanguages = async (opcode, channel) => {
    if (!opcode || !channel) {
      return { success: false, message: "Please select both opcode and channel" };
    }

    setLoading(true);
    try {
      const res = await fetch(
        `http://172.16.130.8:7070/v2/collect/bundle/axi/get-language?opcode=${opcode}&channel=${channel}`
      );
      const result = await res.json();

      setData(result || []);
      return { success: true, message: "Languages fetched successfully" };
    } catch (err) {
      console.error("Fetch Languages Error:", err);
      return { success: false, message: "Failed to fetch languages" };
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, fetchLanguages };
};

export default useGetHook;
