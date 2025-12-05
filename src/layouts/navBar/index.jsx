import React, { useState } from "react";
import { Squash as HamburgerSquash } from "hamburger-react";
import { useWindowScroll } from "react-use";
import { Link, useLocation } from "react-router-dom";
import DropDown from "./DropDown";
import { images } from "../../assets/website_images/images";
import Button from "../../ui/Button/Index";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { y } = useWindowScroll();
  const navList = [
    {
      title: "about us",
      url: "/about-us",
    },
    {
      title: "FAQs",
      url: "/faqs",
    },
    {
      title: "blog",
      url: "/blogs",
    },
    {
      title: "contact us",
      url: "/contact-us",
    },
  ];
  const location = useLocation();
  const pathName = location.pathname;
  return (
    <>
      <nav
        className={`z-50 w-full  top-0 transition-all duration-300  ${
          y > 50 ? "bg-mainbg fixed shadow-xl " : ""
        }`}
      >
        <MainContainer
          className={`z-20   flex items-center justify-between  ${
            y > 50 ? "py-5" : "py-10"
          }`}
        >
          <div className="relative lg:hidden">
            <div className="z-50">
              <HamburgerSquash toggled={isOpen} toggle={setIsOpen} />
              {isOpen && (
                <div className="w-full ">
                  <DropDown
                    navList={navList}
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                  />
                </div>
              )}
            </div>
          </div>
          <ul className="flex items-center xl:gap-6 gap-4 max-lg:hidden">
            {navList.map((item, index) => {
              const isActive = pathName === item.url;
              return (
                <li
                  key={index}
                  className={`cursor-pointer font-bold transition-all duration-500 text-priText hover:text-priText group hover:scale-110 font-satoshi-medium  ${
                    isActive ? "text-priText scale-110 " : ""
                  }`}
                >
                  <Link to={item.url} className="relative group-hover:w-full">
                    {item.title}
                  </Link>
                  <span
                    className={`absolute left-0 bottom-0 h-0.5 w-0 bg-primary_heading transition-all duration-500 group-hover:w-full ${
                      isActive ? "w-full" : ""
                    }`}
                  ></span>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-center h-12 w-12">
            <img
              src={images.logo}
              alt="Logo"
              className="h-full w-full object-contain shadow-md"
            />
          </div>
          <div className="flex gap-4 max-lg:hidden">
            <Button
              variant="secondary"
              className="font-medium font-satoshi-medium"
            >
              Sign in
            </Button>
            <Button variant="primary font-satoshi-medium">Get Started</Button>
          </div>
        </MainContainer>
      </nav>
    </>
  );
};

export default NavBar;
