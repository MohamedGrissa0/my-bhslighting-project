import React, { useState, useEffect, useRef, useCallback } from "react";
import { DotsThreeVertical, PencilSimple, Trash } from "phosphor-react";
import { Checkbox } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const OrdersTable = ({ orders, setOrders }) => {
  const [checkedId, setCheckedId] = useState(null);
  const [actionMenuId, setActionMenuId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editedOrder, setEditedOrder] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        actionMenuId !== null
      ) {
        setActionMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [actionMenuId]);

  const getStatusColor = useCallback((status) => {
    switch (status) {
      case "delivered":
        return "bg-green-600";
      case "pending":
        return "bg-yellow-600";
      case "shipped":
        return "bg-blue-600";
      case "cancelled":
        return "bg-red-600";
      default:
        return "bg-gray-700";
    }
  }, []);

  const startEdit = useCallback(
    (order) => {
      setEditingId(order._id);
      setEditedOrder({ ...order });
      setActionMenuId(null);
    },
    [setEditingId, setEditedOrder, setActionMenuId]
  );

  const saveEdit = useCallback(async () => {
    if (!editingId || !editedOrder) return;

    setLoadingId(editingId);
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedOrder),
      });
      if (!res.ok) throw new Error("Failed to update order");
      const updatedOrder = await res.json();

      setOrders((prev) =>
        prev.map((order) => (order._id === editingId ? updatedOrder : order))
      );

      toast.success("Order updated successfully!");
      setEditingId(null);
      setEditedOrder(null);
    } catch (err) {
      toast.error(err.message || "Error updating order");
    } finally {
      setLoadingId(null);
    }
  }, [editingId, editedOrder, setOrders]);

  const deleteOrder = useCallback(
    async (id) => {
      if (!window.confirm("Are you sure you want to delete this order?")) return;
      setLoadingId(id);
      try {
        const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete order");

        setOrders((prev) => prev.filter((order) => order._id !== id));
        toast.success("Order deleted successfully!");
        if (actionMenuId === id) setActionMenuId(null);
      } catch (err) {
        toast.error(err.message || "Error deleting order");
      } finally {
        setLoadingId(null);
      }
    },
    [setOrders, actionMenuId]
  );

  return (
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
                disabled={loadingId !== null}
                checked={checkedId !== null}
                onChange={() => setCheckedId(checkedId === null ? "all" : null)}
                inputProps={{ "aria-label": "Select all orders" }}
              />
            </th>
            <th className="px-4 py-6 font-medium">Order</th>
            <th className="px-4 py-6 font-medium">Client</th>
            <th className="px-4 py-6 font-medium">City</th>
            <th className="px-4 py-6 font-medium">Phone</th>
            <th className="px-4 py-6 font-medium">Products</th>
            <th className="px-4 py-6 font-medium">Total</th>
            <th className="px-4 py-6 font-medium">Status</th>
            <th className="px-4 py-6 font-medium">
              <DotsThreeVertical size={20} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          <AnimatePresence>
            {orders.map((order) => {
              const isRowMenuOpen = actionMenuId === order._id;
              const isEditing = editingId === order._id;
              const isLoading = loadingId === order._id;

              return (
                <motion.tr
                  key={order._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="hover:bg-[#1f2937]"
                >
                  <td className="px-4 py-4">
                    <Checkbox
                      checked={checkedId === order._id || checkedId === "all"}
                      onChange={() =>
                        setCheckedId(checkedId === order._id ? null : order._id)
                      }
                      sx={{
                        color: "#00a76f",
                        "&.Mui-checked": { color: "#00a76f" },
                      }}
                      disabled={loadingId !== null}
                      inputProps={{
                        "aria-label": `Select order ${order._id.slice(-5)}`,
                      }}
                    />
                  </td>
                  <td className="px-4 py-4">{order._id.slice(-5)}</td>
                  <td className="px-4 py-4">
                    {isEditing ? (
                      <input
                        value={editedOrder?.clientName || ""}
                        onChange={(e) =>
                          setEditedOrder((prev) => ({
                            ...prev,
                            clientName: e.target.value,
                          }))
                        }
                        className="bg-gray-800 rounded p-1 w-full text-white text-sm"
                        disabled={isLoading}
                      />
                    ) : (
                      order.clientName
                    )}
                  </td>
                  <td className="px-4 py-4">
                    {isEditing ? (
                      <input
                        value={editedOrder?.city || ""}
                        onChange={(e) =>
                          setEditedOrder((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        className="bg-gray-800 rounded p-1 w-full text-white text-sm"
                        disabled={isLoading}
                      />
                    ) : (
                      order.city
                    )}
                  </td>
                  <td className="px-4 py-4">
                    {isEditing ? (
                      <input
                        value={editedOrder?.phoneNumber || ""}
                        onChange={(e) =>
                          setEditedOrder((prev) => ({
                            ...prev,
                            phoneNumber: e.target.value,
                          }))
                        }
                        className="bg-gray-800 rounded p-1 w-full text-white text-sm"
                        disabled={isLoading}
                      />
                    ) : (
                      order.phoneNumber
                    )}
                  </td>
                  <td className="px-4 py-4 max-w-[200px] truncate">
                    {order.products
                      .map((p) => `${p.name} (x${p.quantity})`)
                      .join(", ")}
                  </td>
                  <td className="px-4 py-4">${order.totalAmount.toFixed(2)}</td>
                  <td className="px-4 py-4">
                    {isEditing ? (
                      <select
                        value={editedOrder?.status || ""}
                        onChange={(e) =>
                          setEditedOrder((prev) => ({
                            ...prev,
                            status: e.target.value,
                          }))
                        }
                        className="bg-gray-800 text-white rounded p-1"
                        disabled={isLoading}
                      >
                        <option value="pending">Pending</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 text-xs text-white rounded-md ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 relative whitespace-nowrap">
                    {isEditing ? (
                      <div className="flex gap-2">
                        <button
                          onClick={saveEdit}
                          className="px-2 py-1 text-xs bg-green-600 rounded hover:bg-green-500"
                          disabled={isLoading}
                          aria-label={`Save edits for order ${order._id.slice(-5)}`}
                        >
                          {isLoading ? "Saving..." : "Save"}
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2 py-1 text-xs bg-gray-600 rounded hover:bg-gray-500"
                          disabled={isLoading}
                          aria-label={`Cancel edits for order ${order._id.slice(-5)}`}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <DotsThreeVertical
                          size={20}
                          className={`text-gray-400 cursor-pointer ${
                            isLoading || loadingId !== null
                              ? "pointer-events-none opacity-50"
                              : ""
                          }`}
                          onClick={() =>
                            setActionMenuId(isRowMenuOpen ? null : order._id)
                          }
                          aria-label={`Open action menu for order ${order._id.slice(-5)}`}
                        />
                        {isRowMenuOpen && (
                          <div
                            ref={dropdownRef}
                            className="absolute top-10 right-0 bg-[#1f2937] shadow-lg rounded-md border border-gray-700 flex flex-col z-50 w-32"
                          >
                            <button
                              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm"
                              onClick={() => startEdit(order)}
                              disabled={isLoading}
                              aria-label={`Edit order ${order._id.slice(-5)}`}
                            >
                              <PencilSimple size={18} />
                              <span>Edit</span>
                            </button>
                            <button
                              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm text-red-400"
                              onClick={() => deleteOrder(order._id)}
                              disabled={isLoading}
                              aria-label={`Delete order ${order._id.slice(-5)}`}
                            >
                              <Trash size={18} />
                              <span>{isLoading ? "Deleting..." : "Delete"}</span>
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(OrdersTable);
