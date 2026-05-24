"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import axios from "axios";
import toast from "react-hot-toast";
import { clearCart } from "../store/cartSlice"; // <-- import clearCart action

export default function Commande() {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const shippingCost = 7.0;
  const subtotal = (Array.isArray(cart) ? cart : []).reduce(
    (acc, item) => acc + ((item.discountPrice ?? item.price) * (item.quantity ?? 0)),
    0
  );

  const total = subtotal + shippingCost;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async () => {
    if (!cart.length) {
      toast.error("Votre panier est vide.");
      return;
    }

    try {
      const orderPayload = {
        clientName: `${firstName} ${lastName}`,
        email,
        city,
        phoneNumber: phone,
        shippingAddress: address,
        totalAmount: total,
        products: cart.map((item) => ({
          _id: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          discountPrice: item.discountPrice ?? 0,
          quantity: item.quantity,
          stock: item.stock,
          variants: item.variants ?? { Size: "", Color: "" },
        })),
        status: "pending",
        paymentStatus: "unpaid",
      };

      const res = await axios.post("http://localhost:5000/api/orders", orderPayload);
      if (res.status === 200 || res.status === 201) {
        toast.success("Commande passée avec succès !");
        dispatch(clearCart());              // Clear redux cart
        localStorage.removeItem("cart");    // Clear localStorage cart

        // Reset form fields
        setFirstName("");
        setLastName("");
        setEmail("");
        setAddress("");
        setCity("");
        setPhone("");
        setSuccessMessage("Votre commande a été enregistrée avec succès.");
      } else {
        toast.error("Erreur lors de la soumission de la commande.");
      }
    } catch (error: any) {
      console.error("Order submission failed:", error);
      toast.error("Une erreur est survenue lors de la commande.");
    }
  };

  return (
    <main className="min-h-screen mt-28 px-4 md:px-16">
      <div className="max-w-7xl mx-auto min-h-screen grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Column: Form */}
        <section className="bg-white p-8">
          <div className="mb-8">
            <h2 className="font-semibold text-lg mb-4">Livraison</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Prénom"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2"
              />
              <input
                type="text"
                placeholder="Nom"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 mb-4"
            />
            <input
              type="text"
              placeholder="Adresse"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 mb-4"
            />
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Ville"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2"
              />
              <input
                type="tel"
                placeholder="Téléphone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-semibold text-lg mb-3">Mode d’expédition</h2>
            <div className="border border-blue-600 rounded-md p-3 flex justify-between bg-blue-50">
              <span>Livraison</span>
              <span className="font-semibold">{shippingCost.toFixed(3)} DT</span>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">Paiement</h2>
            <button
              className="text-sm text-white rounded-lg bg-black px-6 py-3"
              onClick={handleSubmit}
            >
              Passez la commande
            </button>

            {successMessage && (
              <p className="mt-4 text-green-600 font-semibold">{successMessage}</p>
            )}
          </div>
        </section>

        {/* Right Column: Order Summary */}
        <section className="bg-gray-100 rounded-lg p-8 shadow">
          {cart.length === 0 ? (
            <p>Votre panier est vide.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between border-b border-gray-200 pb-4 mb-4"
                >
                  <div className="relative w-16 h-16 rounded-md overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                    <div className="absolute top-0 right-0 bg-gray-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1 px-4">
                    <p className="text-sm text-gray-900">{item.name}</p>
                  </div>
                  <div className="text-sm font-semibold">
                    {(item.discountPrice ?? item.price).toFixed(3)} DT
                  </div>
                </div>
              ))}

              <div className="border-t border-gray-300 pt-4">
                <div className="flex justify-between mb-2">
                  <span>Sous-total</span>
                  <span>{subtotal.toFixed(3)} DT</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span>Expédition</span>
                  <span>{shippingCost.toFixed(3)} DT</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>TND {total.toFixed(3)} DT</span>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
