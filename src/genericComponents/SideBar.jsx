import React, { useEffect, useMemo } from "react";
import SubMenu from "./SubMenu";
import { getSidebarDataByRole } from "./SideBarData";
import { IMAGES } from "../assets/website_images";

export default function Sidebar({ isOpen }) {
  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem("dummy_user"));
  const userRole = userData?.user?.userRole || userData?.role || 'customer';
  console.log("userRole", userRole)
  // Get sidebar data based on user role
  const sidebarData = useMemo(() => {
    return getSidebarDataByRole(userRole);
  }, [userRole]);

  // Log current user role for debugging
  useEffect(() => {
    console.log('Current user role:', userRole);
    console.log('Sidebar data loaded for role:', userRole);
  }, [userRole]);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-40 lg:hidden"
          onClick={() => { }} // This will be handled by parent
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:static lg:shadow-none`}
      >
        <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 bg-[#D9EFFD]">


          <nav className="p-4 space-y-2">
            {/* Role indicator - for development/debugging */}
            <div className="px-4">
              {/* <p className="text-xs text-gray-500 capitalize">
                Role: <span className="font-medium text-blue-600">{userRole}</span>
              </p> */}
              <div className="flex justify-center items-center pt-4 mb-10">
                <img src={IMAGES.LOGO_TRANSPARENT} />
              </div>
            </div>
            {sidebarData?.map((item, index) => (
              <SubMenu key={index} item={item} />
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}