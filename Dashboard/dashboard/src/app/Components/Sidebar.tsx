"use client";
import {
  House,
  Storefront,
  Package,
  Tag,
  ShoppingCart,
  Receipt,
  Users,
  Truck,
  Wallet,
  Star,
  Headset,
  ChartBar,
  Bell,
  Gear,
  SignOut,
  CaretLeft,
  CaretRight,
  PencilSimple,
  Plus,
} from "phosphor-react";

import { motion, AnimatePresence } from "framer-motion";
import { useMyContext } from "./MyContext";
import { useState } from "react";
import Image from "next/image";
import logo from "../../assets/logo-modified.png";
import { useRouter } from "next/navigation";

const Sidebar = () => {
  const { Open, setOpen } = useMyContext();
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const router = useRouter();

  const toggleSubMenu = (label: string, href?: string) => {
    if (href) router.push(href);
    setActiveSubMenu((prev) => (prev === label ? null : label));
  };

  const menuItems = [
    { label: "Dashboard", icon: House, href: "/" },
    // { label: "Storefront", icon: Storefront, href: "/" },
    {
      label: "Product",
      icon: Package,
      href: "/product",
      submenu: [
        // { label: "Edit", icon: PencilSimple, href: "/product/edit" },
        { label: "New", icon: Plus, href: "/product/new" },
      ],
    },
    {
      label: "Article",
      icon: Package,
      href: "/article",
      submenu: [
        // { label: "Edit", icon: PencilSimple, href: "/article/edit" },
        { label: "New", icon: Plus, href: "/article/new" },
      ],
    },
    { label: "Categories", icon: Tag, href: "/categories" },
    { label: "Orders", icon: ShoppingCart, href: "/orders" ,
       submenu: [
        { label: "Edit", icon: PencilSimple, href: "/orders/edit" },
        { label: "New", icon: Plus, href: "/orders/new" },
      ],
     },
    // { label: "Invoices", icon: Receipt, href: "/" },
    { label: "Customers", icon: Users, href: "/customers" },
    { label: "partenaires", icon: Users, href: "/partenaires" },

    
    // { label: "Discounts", icon: Tag, href: "/" },
    // { label: "Shipping", icon: Truck, href: "/" },
    // { label: "Payments", icon: Wallet, href: "/" },
    // { label: "Reviews", icon: Star, href: "/" },
    // { label: "Support", icon: Headset, href: "/" },
    // { label: "Analytics", icon: ChartBar, href: "/" },
    // { label: "Notifications", icon: Bell, href: "/" },
  ];

  const settingsItems = [
    { label: "Settings", icon: Gear },
    { label: "Logout", icon: SignOut },
  ];

  return (
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: 0, width: Open ? 100 : 280 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="py-8 px-4 sm:px-6 flex flex-col justify-between h-screen  bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white border-r border-[#676c70]/40"
    >
      {/* Toggle Button */}
      <div className="relative">
        <div
          className="absolute -right-5 top-0 bg-[#1c252e] p-2 rounded-full cursor-pointer shadow-md hover:bg-[#29313a] transition"
          onClick={() => setOpen(!Open)}
        >
          {Open ? (
            <CaretRight size={14} weight="bold" />
          ) : (
            <CaretLeft size={14} weight="bold" />
          )}
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center justify-center my-4">
          <Image src={logo} alt="Logo" width={40} height={40} />
          <p
            className={`text-xs font-semibold tracking-wide mt-2 transition-opacity ${
              Open ? "opacity-100" : "opacity-0"
            }`}
          >
            BHSLIGHTING
          </p>
        </div>

        {/* Menu Items */}
        <nav className="mt-6 flex flex-col gap-2">
          {menuItems.map(({ label, icon: Icon, href, submenu }) => (
            <div key={label}>
              <div
                onClick={() => submenu ? toggleSubMenu(label, href) : router.push(href)}
                className={`flex items-center gap-3 p-2 rounded-lg transition hover:bg-[#1c252e] cursor-pointer ${
                  Open ? "flex-col text-center" : "flex-row"
                }`}
              >
                <Icon size={22} />
                <span className={`text-sm font-medium`}>{label}</span>
              </div>

              {/* Submenu if exists */}
              <AnimatePresence>
                {submenu && activeSubMenu === label && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="pl-4 mt-1 flex flex-col gap-1 overflow-hidden"
                  >
                    {submenu.map(({ label: subLabel, href, icon: SubIcon }) => (
                      <a
                        key={subLabel}
                        href={href}
                        className="flex items-center gap-2 text-sm text-[#cbd5e1] hover:text-white transition px-2 py-1 rounded-md hover:bg-[#1c252e]"
                      >
                        <SubIcon size={18} />
                        {subLabel}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 flex flex-col gap-2">
        {settingsItems.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className={`flex items-center gap-3 p-2 rounded-lg hover:bg-[#1c252e] cursor-pointer transition ${
              Open ? "flex-col text-center" : "flex-row"
            }`}
          >
            <Icon size={22} />
            <span className={`text-sm`}>{label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Sidebar;
