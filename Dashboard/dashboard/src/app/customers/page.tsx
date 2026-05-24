"use client";

import React, { useState, useRef, useEffect } from "react";
import { DotsThreeVertical, Trash, Eye, UsersThree } from "phosphor-react";
import { Checkbox } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const clients = [
  {
    id: "U001",
    name: "Alice Johnson",
    email: "alice@example.com",
    date: "01 Jul 2025",
    status: "Active",
  },
  {
    id: "U002",
    name: "Bob Smith",
    email: "bob@example.com",
    date: "28 Jun 2025",
    status: "Inactive",
  },
  {
    id: "U003",
    name: "Charlie Lee",
    email: "charlie@example.com",
    date: "22 Jun 2025",
    status: "Active",
  },
];

const getStatusStyle = (status) => {
  switch (status) {
    case "Active":
      return "bg-green-600";
    case "Inactive":
      return "bg-gray-500";
    default:
      return "bg-gray-700";
  }
};

const ClientDashboard = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [viewedClient, setViewedClient] = useState(null);
  const [clientList, setClientList] = useState(clients);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setMenuOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = (id) => {
    setClientList((prev) => prev.filter((client) => client.id !== id));
    setMenuOpenId(null);
  };

  return (
    <div className="min-h-screen text-white px-4 sm:px-6 lg:px-12 py-10">
      <div className="max-w-screen-xl mx-auto space-y-6">
          <div>
          <h1 className="text-3xl font-bold tracking-tight">🙎🏻 Clients</h1>
          <div className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2">
            <span>Dashboard</span>
            <span>/</span>
            <span>Clients</span>
            <span>/</span>
            <span className="text-white font-medium">List</span>
          </div>
        </div>
        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/10 backdrop-blur-md rounded-xl p-5 flex items-center gap-4 shadow-lg"
          >
            <div className="bg-green-500/20 p-3 rounded-full">
              <UsersThree size={28} className="text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-300">Total Clients</p>
              <p className="text-xl font-bold text-white">{clientList.length}</p>
            </div>
          </motion.div>
        </div>

        {/* Table Section */}
        <div className="w-full overflow-x-auto text-white bg-white/10 backdrop-blur-md rounded-2xl">
          <table className="min-w-[700px] w-full divide-y divide-gray-700 text-sm">
            <thead className="bg-[#28323d] text-left">
              <tr>
                <th className="px-4 py-2 font-medium">
                  <Checkbox
                    sx={{
                      color: "#00a76f",
                      "&.Mui-checked": { color: "#00a76f" },
                    }}
                  />
                </th>
                <th className="px-4 py-6 font-medium">Client Name</th>
                <th className="px-4 py-6 font-medium">Email</th>
                <th className="px-4 py-6 font-medium">Join Date</th>
                <th className="px-4 py-6 font-medium">Status</th>
                <th className="px-4 py-6 font-medium">
                  <DotsThreeVertical size={20} />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              <AnimatePresence>
                {clientList.map((client) => {
                  const openMenu = menuOpenId === client.id;
                  return (
                    <motion.tr
                      key={client.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="hover:bg-[#1f2937]"
                    >
                      <td className="px-4 py-4">
                        <Checkbox
                          checked={selectedId === client.id}
                          onChange={() =>
                            setSelectedId(
                              selectedId === client.id ? null : client.id
                            )
                          }
                          sx={{
                            color: "#00a76f",
                            "&.Mui-checked": { color: "#00a76f" },
                          }}
                        />
                      </td>
                      <td className="px-4 py-4 font-medium truncate max-w-[180px]">
                        {client.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-300 truncate">
                        {client.email}
                      </td>
                      <td className="px-4 py-4 text-sm">{client.date}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-2 py-1 text-xs text-white rounded-md ${getStatusStyle(
                            client.status
                          )}`}
                        >
                          {client.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 relative whitespace-nowrap">
                        <DotsThreeVertical
                          size={20}
                          className="text-gray-400 cursor-pointer"
                          onClick={() =>
                            setMenuOpenId(openMenu ? null : client.id)
                          }
                        />
                        {openMenu && (
                          <div
                            ref={dropdownRef}
                            className="absolute top-10 right-0 bg-[#1f2937] shadow-lg rounded-md border border-gray-700 flex flex-col z-50 w-32"
                          >
                            <button
                              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm text-blue-400"
                              onClick={() => setViewedClient(client)}
                            >
                              <Eye size={18} />
                              <span>View</span>
                            </button>
                            <button
                              className="flex items-center gap-2 px-3 py-2 hover:bg-red-700 transition text-sm text-red-400"
                              onClick={() => handleDelete(client.id)}
                            >
                              <Trash size={18} />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* View Modal */}
        {viewedClient && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1f2937] p-6 rounded-xl max-w-sm w-full text-white shadow-xl relative"
            >
              <button
                className="absolute top-2 right-2 text-gray-400 hover:text-white"
                onClick={() => setViewedClient(null)}
              >
                ✕
              </button>
              <h2 className="text-xl font-bold mb-2">{viewedClient.name}</h2>
              <p className="text-sm text-gray-400 mb-1">ID: {viewedClient.id}</p>
              <p className="text-sm text-gray-400 mb-1">Email: {viewedClient.email}</p>
              <p className="text-sm text-green-400">Status: {viewedClient.status}</p>
              <p className="text-sm text-gray-300 mt-2">Joined: {viewedClient.date}</p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
