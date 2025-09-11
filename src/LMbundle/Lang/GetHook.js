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
        `http://10.5.214:6060/collect/bundle/get-language?opcode=${opcode}&channel=${channel}`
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
