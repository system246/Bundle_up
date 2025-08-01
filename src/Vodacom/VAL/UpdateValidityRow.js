// hooks/UpdateValidityRow.js
const updateValidityAPI = async (payload) => {
    try {
      const response = await fetch('http://172.16.130.8:7070/v2/collect/bundle/val-update', {
        method: 'POST',
         headers: {
           Authorization: "1234rt",
            "Content-Type": "application/json",
            "X-TIMESTAMP":"WERTYUI"
          },
        body: JSON.stringify(payload),
      });
  
      const data = await response.json();
      return {
        success: response.ok,
        message: data.message || 'Updated successfully',
      };
    } catch (error) {
      console.error('API Error:', error);
      return {
        success: false,
        message: 'Something went wrong',
      };
    }
  };
  
  export default updateValidityAPI;
  