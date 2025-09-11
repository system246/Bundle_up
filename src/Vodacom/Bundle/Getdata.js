import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const useAxios = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalElements, setTotalElements] = useState(0);  
  const [totalPages, setTotalPages] = useState(0);        // <-- new
  const [error, setError] = useState(null);
  const [filters, setFiltersState] = useState({ opcode: "", flag: "" });
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(22);

  const API_URL = `http://172.16.130.8:7070/v2/collect/bundle/axi/txn?size=${pageSize}&page=${
    currentPage === 0 ? 0 : currentPage - 1
  }`;

  const fetchData = useCallback(
    async (customOpcode = filters.opcode, customFlag = filters.flag) => {
      setLoading(true);
      setError(null);

      const requestBody = {
        bundleId: "",
        opcode: customOpcode,
        flag: customFlag || "",
      };

      try {
        const response = await axios.post(API_URL, requestBody, {
          headers: {
            Authorization: "1234rt",
            "Content-Type": "application/json",
            "X-TIMESTAMP": "WERTYUI",
          },
        });

        const content = response?.data?.BUNDLE?.content || [];
        const total = response?.data?.BUNDLE?.totalElements || 0;  
        const pages = response?.data?.BUNDLE?.totalPages || 0;

        setData(Array.isArray(content) ? content : []);
        setTotalElements(total);  // <-- store total elements
        setTotalPages(pages);     // <-- store total pages
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    },
    [filters, currentPage, pageSize]
  );

  useEffect(() => {
    fetchData(filters.opcode, filters.flag);
    console.log("Filters changed:", filters);
  }, [filters, fetchData]);

  const setFilters = (updater) => {
    setFiltersState((prev) =>
      typeof updater === "function" ? updater(prev) : updater
    );
  };

  return {
    data,
    pageSize,
    currentPage,
    totalElements,
    totalPages,          // <-- return total pages
    loading,
    error,
    refetch: fetchData,
    setFilters,
    setCurrentPage,
    setPageSize
  };
};

export default useAxios;
