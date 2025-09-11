// AddBundlehook.js
import axios from "axios";

const API_URL = "http://172.16.130.8:7070/v2/collect/bundle/axi/add-bundle";

const useAddBundle = () => {
  const addBundle = async (bundleData) => {
    try {
      const response = await axios.post(API_URL, bundleData, {
        headers: {
          Authorization: "1234rt",
          "Content-Type": "application/json",
          "X-TIMESTAMP": "WERTYUI"
        }
      });
      console.log(response.data);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return { addBundle };
};

export default useAddBundle;
