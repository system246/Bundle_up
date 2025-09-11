import { useState } from 'react';
import axios from 'axios';

// Base API root
const BASE_URL = 'http://172.16.130.8:6060/collect/bundle';

const useDeleteHook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Delete a single resource by ID
  const deleteSingle = async (id) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await axios.delete(`${BASE_URL}/del-opcode/${id}`, {
        headers: { 'Content-Type': 'application/json' },
      });

      const msg = `Item with ID ${id} deleted successfully.`;
      setSuccessMessage(msg);
      return { success: true, message: msg };
    } catch (err) {
      console.error('DELETE SINGLE API Error:', err);
      const msg = err.response?.data?.message || err.message || 'Failed to delete item.';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Delete multiple resources (expects an array of IDs)
  const deleteMany = async (ids = []) => {
    if (!Array.isArray(ids) || ids.length === 0) {
      return { success: false, message: 'No IDs provided for bulk delete.' };
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await axios.post(`${BASE_URL}/del-opcode-list`, { ids }, {
        headers: { 'Content-Type': 'application/json' },
      });

      const msg = `${ids.length} item(s) deleted successfully.`;
      setSuccessMessage(msg);
      return { success: true, message: msg };
    } catch (err) {
      console.error('DELETE MANY API Error:', err);
      const msg = err.response?.data?.message || err.message || 'Failed to delete multiple items.';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, successMessage, deleteSingle, deleteMany };
};

export default useDeleteHook;
