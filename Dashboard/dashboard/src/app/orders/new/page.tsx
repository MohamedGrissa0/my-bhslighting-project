"use client";

import React, { useEffect, useState } from "react";
import Select, { components } from "react-select";
import toast from "react-hot-toast";

const IMAGE_BASE_URL = "http://localhost:5000/uploads/";

export default function DynamicOrderPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [client, setClient] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [orderProducts, setOrderProducts] = useState([
    { productId: null, name: "", quantity: 1, price: 0, totalPrice: 0, image: "" },
  ]);

  const [delivery, setDelivery] = useState({
    method: "Standard",
    cost: 0,
    status: "Pending",
    trackingNumber: "",
  });

  const [paymentStatus, setPaymentStatus] = useState("Pending");
  const [orderTotal, setOrderTotal] = useState(0);

  useEffect(() => {
    async function fetchProducts() {
      setLoadingProducts(true);
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();
        setAllProducts(data);
      } catch (error) {
        toast.error("Failed to fetch products");
      }
      setLoadingProducts(false);
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    const productsSum = orderProducts.reduce((acc, p) => acc + p.totalPrice, 0);
    setOrderTotal(productsSum + Number(delivery.cost || 0));
  }, [orderProducts, delivery.cost]);

  const handleClientChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handleDeliveryChange = (e) => {
    const { name, value } = e.target;
    setDelivery({ ...delivery, [name]: value });
  };

  const handlePaymentChange = (e) => {
    setPaymentStatus(e.target.value);
  };

  // Custom option with image and label for react-select
  const Option = (props) => {
    const { data, innerRef, innerProps } = props;
    return (
      <div
        ref={innerRef}
        {...innerProps}
        className="flex items-center gap-3 p-2 hover:bg-green-600 cursor-pointer"
      >
        <img
          src={data.image ? IMAGE_BASE_URL + data.image : "/no-image.png"}
          alt={data.label}
          className="w-10 h-10 object-cover rounded-md shadow-sm"
        />
        <span className="text-white">{data.label}</span>
      </div>
    );
  };

  const SingleValue = ({ data }) => (
    <div className="flex items-center gap-3">
      <img
        src={data.image ? IMAGE_BASE_URL + data.image : "/no-image.png"}
        alt={data.label}
        className="w-8 h-8 object-cover rounded-md shadow-sm"
      />
      <span>{data.label}</span>
    </div>
  );

  const handleProductSelect = (index, selectedOption) => {
    const updated = [...orderProducts];

    if (selectedOption) {
      updated[index].productId = selectedOption.value;
      updated[index].name = selectedOption.label;
      const found = allProducts.find((p) => p._id === selectedOption.value);
      updated[index].price = found ? found.price : 0;
      updated[index].quantity = 1;
      updated[index].totalPrice = updated[index].price * updated[index].quantity;
      updated[index].image = found && found.images && found.images.length ? found.images[0] : "";
    } else {
      updated[index] = { productId: null, name: "", quantity: 1, price: 0, totalPrice: 0, image: "" };
    }
    setOrderProducts(updated);
  };

  const handleQuantityChange = (index, qty) => {
    if (qty < 1) return;
    const updated = [...orderProducts];
    updated[index].quantity = qty;
    updated[index].totalPrice = updated[index].price * qty;
    setOrderProducts(updated);
  };

  const addProductRow = () => {
    setOrderProducts([
      ...orderProducts,
      { productId: null, name: "", quantity: 1, price: 0, totalPrice: 0, image: "" },
    ]);
  };

  const removeProductRow = (index) => {
    if (orderProducts.length === 1) return;
    const updated = orderProducts.filter((_, i) => i !== index);
    setOrderProducts(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!client.fullName || !client.email || !client.phone || !client.address) {
      toast.error("Please fill all required client information fields.");
      return;
    }
    if (orderProducts.some((p) => !p.productId || p.quantity < 1)) {
      toast.error("Please select valid products and quantities.");
      return;
    }

    const orderData = {
      client,
      products: orderProducts.map(({ productId, name, quantity, price, totalPrice }) => ({
        productId,
        name,
        quantity,
        price,
        totalPrice,
      })),
      delivery,
      paymentStatus,
      orderTotal,
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      if (!res.ok) throw new Error("Failed to create order");

      toast.success("Order created successfully!");
      setClient({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        country: "",
      });
      setOrderProducts([{ productId: null, name: "", quantity: 1, price: 0, totalPrice: 0, image: "" }]);
      setDelivery({ method: "Standard", cost: 0, status: "Pending", trackingNumber: "" });
      setPaymentStatus("Pending");
      setOrderTotal(0);
    } catch (error) {
      toast.error(error.message || "Failed to create order");
    }
  };

  // Prepare react-select options with images
  const productOptions = allProducts.map((p) => ({
    value: p._id,
    label: p.name,
    image: p.images && p.images.length ? p.images[0] : "",
    price: p.price,
  }));

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gray-900 rounded-lg shadow-lg text-white min-h-screen">
      <h1 className="text-5xl font-extrabold mb-12 text-center text-green-400 tracking-wide">
        New Order
      </h1>

      <form onSubmit={handleSubmit} className="space-y-14">
        {/* Client Info */}
        <section className="bg-gray-800 rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-semibold mb-8 border-b border-green-500 pb-3">
            Client Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Full Name", name: "fullName", required: true },
              { label: "Email", name: "email", type: "email", required: true },
              { label: "Phone", name: "phone", type: "tel", required: true },
              { label: "Address", name: "address", required: true },
              { label: "City", name: "city" },
              { label: "Postal Code", name: "postalCode" },
              { label: "Country", name: "country" },
            ].map(({ label, name, type = "text", required = false }) => (
              <div key={name} className="flex flex-col">
                <label htmlFor={name} className="mb-2 font-medium text-green-400">
                  {label} {required && <span className="text-red-500">*</span>}
                </label>
                <input
                  type={type}
                  id={name}
                  name={name}
                  value={client[name]}
                  onChange={handleClientChange}
                  required={required}
                  placeholder={`Enter ${label.toLowerCase()}`}
                  className="p-4 rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Products */}
        <section className="bg-gray-800 rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-semibold mb-8 border-b border-green-500 pb-3">
            Products
          </h2>

          {loadingProducts ? (
            <p className="text-center text-gray-400">Loading products...</p>
          ) : (
            <div className="space-y-8">
              {orderProducts.map((prod, i) => (
                <div
                  key={i}
                  className="flex flex-col md:flex-row items-center gap-6 bg-gray-700 rounded-lg p-5 shadow-md"
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-20 h-20 rounded-md overflow-hidden shadow-lg flex-shrink-0 border border-green-500">
                      {prod.image ? (
                        <img
                          src={IMAGE_BASE_URL + prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full bg-gray-600 text-gray-400 text-xs">
                          No Image
                        </div>
                      )}
                    </div>

                    <div className="flex-grow min-w-0">
                      <Select
                        options={productOptions}
                        value={
                          prod.productId
                            ? productOptions.find((opt) => opt.value === prod.productId)
                            : null
                        }
                        onChange={(opt) => handleProductSelect(i, opt)}
                        placeholder="Select a product..."
                        isClearable
                        components={{ Option, SingleValue }}
                        styles={{
                          control: (provided) => ({
                            ...provided,
                            backgroundColor: "#1f2937",
                            borderColor: "#4ade80",
                            color: "white",
                            minHeight: "40px",
                          }),
                          singleValue: (provided) => ({
                            ...provided,
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }),
                          menu: (provided) => ({
                            ...provided,
                            backgroundColor: "#1f2937",
                          }),
                          option: (provided, state) => ({
                            ...provided,
                            backgroundColor: state.isFocused ? "#4ade80" : "#111827",
                            color: state.isFocused ? "#111827" : "white",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }),
                        }}
                        theme={(theme) => ({
                          ...theme,
                          colors: {
                            ...theme.colors,
                            primary: "#4ade80",
                          },
                        })}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <label
                      htmlFor={`qty-${i}`}
                      className="text-green-400 font-semibold"
                      aria-label="Quantity"
                    >
                      Qty:
                    </label>
                    <input
                      id={`qty-${i}`}
                      type="number"
                      min="1"
                      className="w-20 p-2 rounded-md bg-gray-700 border border-gray-600 text-white text-center focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                      value={prod.quantity}
                      onChange={(e) => handleQuantityChange(i, Number(e.target.value))}
                      disabled={!prod.productId}
                    />
                  </div>

                  <div className="text-right w-24 font-extrabold text-green-400 text-lg select-none">
                    ${prod.totalPrice.toFixed(2)}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeProductRow(i)}
                    className="text-red-500 hover:text-red-700 text-2xl font-bold"
                    aria-label="Remove product"
                  >
                    &times;
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addProductRow}
                className="mt-2 inline-block rounded-md bg-green-600 px-6 py-3 text-white font-semibold hover:bg-green-700 transition shadow-md"
              >
                + Add Another Product
              </button>
            </div>
          )}
        </section>

        {/* Delivery */}
        <section className="bg-gray-800 rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-semibold mb-8 border-b border-green-500 pb-3">
            Delivery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <select
              name="method"
              value={delivery.method}
              onChange={handleDeliveryChange}
              className="p-4 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            >
              <option value="Standard">Standard</option>
              <option value="Express">Express</option>
              <option value="Pickup">Pickup</option>
            </select>

            <input
              type="number"
              name="cost"
              min="0"
              step="0.01"
              value={delivery.cost}
              onChange={handleDeliveryChange}
              placeholder="Delivery Cost"
              className="p-4 rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            <input
              type="text"
              name="trackingNumber"
              value={delivery.trackingNumber}
              onChange={handleDeliveryChange}
              placeholder="Tracking Number (optional)"
              className="p-4 rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />
          </div>
        </section>

        {/* Summary & Payment */}
        <section className="bg-gray-800 rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-semibold mb-6 border-b border-green-500 pb-3">
            Summary & Payment
          </h2>

          <div className="flex justify-between items-center mb-6 text-2xl font-extrabold text-green-400 select-none">
            <div>Total:</div>
            <div>${orderTotal.toFixed(2)}</div>
          </div>

          <select
            value={paymentStatus}
            onChange={handlePaymentChange}
            className="w-full p-4 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </section>

        <button
          type="submit"
          className="w-full py-5 mt-8 bg-green-600 hover:bg-green-700 rounded-md font-extrabold text-2xl tracking-wide transition-shadow shadow-green-500/60"
        >
          Create Order
        </button>
      </form>
    </div>
  );
}
