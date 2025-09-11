// import { useState } from 'react';
// import axios from 'axios';

// const useUpdtFlagchnl = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const updateData = async (selectedItems) => {
//     if (!selectedItems.length) {
//       console.warn("⚠️ No items selected for update.");
//       return null;
//     }

//     setLoading(true);
//     setError(null);

//     try {
//       const response = await axios.post(
//         "http://172.16.130.8:7070/v2/collect/bundle/add-channels",
//         selectedItems,
//         {
//           headers: {
//             Authorization: "1234rt",
//             "Content-Type": "application/json",
//             "X-TIMESTAMP": "WERTYUI",
//           },
//         }
//       );

//       const content = response?.data?.BUNDLE?.content || [];
//       console.log("Update Successful:", content);

//       return { content, raw: response.data }; // return both content and full response
//     } catch (err) {
//       console.error("Update Error:", err.response?.data?.message || err.message);
//       setError(err.response?.data?.message || err.message);
//       throw err; // optional: allow component to handle it
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { updateData, loading, error };
// };

// export default useUpdtFlagchnl;

import axios from 'axios';

const useUpdtFlagchnl = () => {
  const updateData = async (selectedItems) => {
    if (!selectedItems.length) return console.warn("⚠️ No items selected for update.");

    try {
      const response = await axios.post(
     "http://172.16.130.8:7070/v2/collect/bundle/axi/add-channels",
        selectedItems, // Use the selectedItems directly which already contain the toggled flags
        { headers: { Authorization: "1234rt", "Content-Type": "application/json", } }
      );

      console.log("Update Successful:", response?.data?.BUNDLE?.content || "No content returned");
      return response?.data?.BUNDLE?.content;
    } catch (error) {
      console.error(" Update Error:", error.message);
      throw error;
    }
  };

  return { updateData };
};

export default useUpdtFlagchnl;
