import { useState } from 'react';
import axios from 'axios';

const BASE_URL = 'http://172.16.130.8:6060/collect/bundle';

const useDeleteHook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Delete a single channel by ID
  const deleteSingle = async (id) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      console.log(`Deleting channel ID: ${id}`);
      await axios.delete(`${BASE_URL}/del-channel?id=${id}`, {
        headers: { 'Content-Type': 'application/json' },
      });

      const msg = `Channel with ID ${id} deleted successfully.`;
      setSuccessMessage(msg);
      return { success: true, message: msg };
    } catch (err) {
      console.error('DELETE SINGLE CHANNEL API Error:', err);
      setError(err.message || 'Failed to delete channel.');
      return { success: false, message: err.message || 'Delete failed.' };
    } finally {
      setLoading(false);
    }
  };

  // Delete many channels
  const deleteMany = async (ids = []) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      console.log(`Bulk deleting channel IDs:`, ids);
      await axios.post(`${BASE_URL}/del-channel-list`, { ids }, {
        headers: { 'Content-Type': 'application/json' },
      });

      const msg = `${ids.length} channels deleted successfully.`;
      setSuccessMessage(msg);
      return { success: true, message: msg };
    } catch (err) {
      console.error('DELETE MANY CHANNELS API Error:', err);
      setError(err.message || 'Failed to delete multiple channels.');
      return { success: false, message: err.message || 'Bulk delete failed.' };
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, successMessage, deleteSingle, deleteMany };
};

export default useDeleteHook;
