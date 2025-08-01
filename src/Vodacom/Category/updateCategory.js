import axios from 'axios';

const updateCategoryAPI = async (categoryList) => {
  try {
    const response = await axios.post(
      // 'http://172.16.130.8:6060/collect/bundle/bundle-update',
      'http://172.16.130.8:7070/v2/collect/bundle/update-categories',
      categoryList,
      {
          headers: {
            Authorization: "1234rt",
            "Content-Type": "application/xml",
            "X-TIMESTAMP":"WERTYUI"
          },
      }
    );

    const { success, message } = response.data;
    return {
      success,
      message: message || 'Update completed',
    };

  } catch (error) {
    console.error('Update API Error:', error);
    return {
      success: false,
      message: 'Update request failed',
    };
  }
};

export default updateCategoryAPI;
