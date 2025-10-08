import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About Us",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = navigationData.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));

  return (
    <nav className="flex justify-between items-center px-6 py-6">
      <div className="flex items-center gap-2 ">
        <div className="  cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? (
            <X className="md:hidden" />
          ) : (
            <Menu className="md:hidden"></Menu>
          )}
          <ul
            className={`md:hidden absolute duration-1000 ${
              open ? "top-16" : "-top-40"
            } p-3 bg-white z-10`}
          >
            {links}
          </ul>
        </div>

        <h3 className="bg-green-500 px-4 py-2 text-white cursor-pointer font-bold">
          Logo
        </h3>
      </div>

      {/* <ul className="flex justify-center gap-4">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/blog">Blog</a>
        </li>
      </ul> */}

      {/* <ul className="flex justify-center gap-4">
        {navigationData.map((route) => (
          <li key={route.id}>
            <a href={route.path}>{route.name}</a>
          </li>
        ))}
      </ul> */}

      <ul className=" hidden md:flex gap-4">{links}</ul>

      <button className="bg-green-500 px-4 py-2 text-white cursor-pointer">
        Sign Up
      </button>
    </nav>
  );
};

export default Navbar;
