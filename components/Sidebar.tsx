"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Bookings", path: "/bookings" },
    { name: "Tours", path: "/tours" },
    { name: "Transfers", path: "/transfers" },
  ];

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5 fixed">
      <h2 className="text-2xl font-bold mb-6">B2B Panel</h2>

      <ul className="space-y-3">
        {menu.map(item => (
          <li key={item.path}>
            <Link
              href={item.path}
              className={`block px-3 py-2 rounded-md text-sm font-medium 
                ${
                  pathname === item.path
                    ? "bg-gray-700"
                    : "hover:bg-gray-800"
                }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
