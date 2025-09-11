import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaFile, FaFileAlt, FaBars, FaRegFileAlt } from "react-icons/fa";
import { MdPendingActions, MdSpaceDashboard } from "react-icons/md";
import { TbReportAnalytics } from "react-icons/tb";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Dashboard", icon: <MdPendingActions />, path: "/Dashboard" },
        { label: "Status", icon: <MdPendingActions />, path: "/lm/status" },

    { label: "Bundle", icon: <MdSpaceDashboard />, path: "/lm/bundle", reload: true },
    { label: "Category", icon: <TbReportAnalytics />, path: "/lm/category" },
    { label: "Validity", icon: <FaFileAlt />, path: "/lm/validity" },
    { label: "OPCODE", icon: <FaFile />, path: "/lm/opcodes" },
    { label: "Channel", icon: <FaRegFileAlt />, path: "/lm/channel" }, // Added Channel menu item
    { label: "Language", icon: <FaRegFileAlt />, path: "/lm/Language" }, 
  ];

  return (
    <>
      {/* Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-40 ">
        <button
          className="text-white bg-[#0f1e1e] p-2 rounded-md"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaBars size={20} />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-14 left-0  w-45 bg-[#0f1e1e] transition-transform     duration-300 z-40 
          ${ isOpen ? "translate-x-0" : "-translate-x-full"}
           md:translate-x-0 md:static  pr-3`}
      >
        <div className="bar flex flex-col w-[170px]  h-[91.51vh] px-3 py-6 gap-2">
        {/* <div className="absolute inset-0 min-h-screen overflow-y-hidden overflow-x-hidden bg-[#0f1e1e]   px-5"> */}

          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <div
                key={index}
                className={`flex items-center gap-2 font-sans cursor-pointer px-3 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? "bg-[#324d4d] text-white" : "text-gray-100 hover:bg-[#324d4d]"
                } text-[14px] md:text-[16px]`}
                onClick={() => {
                  navigate(item.path);
                  if (item.reload) window.location.reload();
                  if (window.innerWidth < 768) setIsOpen(false); // Auto-close on mobile
                }}
              >
                <span className="text-[17px]">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overlay for small screen */}
      {isOpen && (
        <div
          className="fixed  inset-0 bg-black opacity-40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
