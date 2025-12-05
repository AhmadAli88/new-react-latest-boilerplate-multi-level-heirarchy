import React from "react";
import { PATH } from "../../config";
import {
  BsHouseDoor,
  BsPerson,
  BsGear,
  BsBarChart,
  BsFolder,
  BsPeople,
  BsClipboardData,
  BsFileText,
  BsShop,
  BsCart,
  BsBuilding,
  BsBoxSeam,
  BsBriefcase,
  BsCreditCard,
  BsCalendar,
  BsTruck,
  BsGraphUp,
  BsBell,
  BsShield,
  BsChatDots,
  BsListTask,
  BsFillCarFrontFill,
  BsClipboardCheck,
  BsWindow
} from "react-icons/bs";
import {
  FiSettings,
  FiUsers,
  FiFileText,
  FiHome,
  FiUser,
  FiFolder,
  FiShoppingCart,
  FiPackage,
  FiTruck,
  FiDollarSign,
  FiCalendar,
  FiBriefcase,
  FiGrid,
  FiDatabase,
  FiMessageSquare,

} from "react-icons/fi";
import { LuUsers } from "react-icons/lu";
import { LiaAddressCard } from "react-icons/lia";
// Role-based sidebar configurations
const ROLE_BASED_SIDEBAR = {
  admin: [
    {
      title: "Dashboard",
      icon: <FiHome />,
      path: "/admin-dashboard",
      pathList: ["/admin-dashboard"],
    },
    {
      title: "Booking Management",
      icon: <BsClipboardCheck />,
      path: "/admin/bookings",
      // pathList: ["/admin/users"],
      // subNav: [
      //   {
      //     title: "All Users",
      //     path: "/admin/users/all",
      //     pathList: ["/admin/users/all"],
      //     icon: <BsPeople />,
      //   },
      //   {
      //     title: "Customers",
      //     path: "/admin/users/customers",
      //     pathList: ["/admin/users/customers"],
      //     icon: <BsPerson />,
      //   },
      //   {
      //     title: "Suppliers",
      //     path: "/admin/users/suppliers",
      //     pathList: ["/admin/users/suppliers"],
      //     icon: <BsTruck />,
      //   },
      //   {
      //     title: "Agencies",
      //     path: "/admin/users/agencies",
      //     pathList: ["/admin/users/agencies"],
      //     icon: <BsBuilding />,
      //   },
      //   {
      //     title: "SubAgencies",
      //     path: "/admin/users/subagencies",
      //     pathList: ["/admin/users/subagencies"],
      //     icon: <BsBriefcase />,
      //   },
      // ],
    },
    {
      title: "Suppliers",
      icon: <LuUsers />,
      path: "/admin/suppliers",

    },
    {
      title: "Customers",
      icon: <LuUsers />,
      path: "/admin/customers",
    },
    {
      title: "Agencies",
      icon: <LuUsers />,
      path: "/admin/agencies"
    },
    {
      title: "Notifications",
      icon: <FiUser />,
      path: "/admin/notifications",
    },
    {
      title: "Set Prices",
      icon: <BsCreditCard />,
      path: "/admin/set-prices",
    },
    {
      title: "Wallet",
      icon: <FiUser />,
      path: "/admin/wallet",
    },
    {
      title: "Settings",
      icon: <FiSettings />,
      path: "/admin/settings",
    },
  ],

  customer: [
    {
      title: "Dashboard",
      icon: <FiHome />,
      path: "/customer-dashboard",
      pathList: ["/customer-dashboard"],
    },
    {
      title: "My Bookings",
      icon: <FiShoppingCart />,
      path: "/customer/bookings",
      pathList: ["/customer/bookings"],
      subNav: [
        {
          title: "Active Bookings",
          path: "/customer/bookings/active",
          pathList: ["/customer/bookings/active"],
          icon: <BsCart />,
        },
        {
          title: "Booking History",
          path: "/customer/bookings/history",
          pathList: ["/customer/bookings/history"],
          icon: <BsClipboardData />,
        },
        {
          title: "Cancelled Bookings",
          path: "/customer/bookings/cancelled",
          pathList: ["/customer/bookings/cancelled"],
          icon: <BsFileText />,
        },
      ],
    },
    {
      title: "Events",
      icon: <FiCalendar />,
      path: "/customer/events",
      pathList: ["/customer/events"],
      subNav: [
        {
          title: "Browse Events",
          path: "/customer/events/browse",
          pathList: ["/customer/events/browse"],
          icon: <BsCalendar />,
        },
        {
          title: "My Events",
          path: "/customer/events/my",
          pathList: ["/customer/events/my"],
          icon: <BsCalendar />,
        },
        {
          title: "Wishlist",
          path: "/customer/events/wishlist",
          pathList: ["/customer/events/wishlist"],
          icon: <BsFileText />,
        },
      ],
    },
    {
      title: "Services",
      icon: <FiPackage />,
      path: "/customer/services",
      pathList: ["/customer/services"],
      subNav: [
        {
          title: "Browse Services",
          path: "/customer/services/browse",
          pathList: ["/customer/services/browse"],
          icon: <BsBoxSeam />,
        },
        {
          title: "My Services",
          path: "/customer/services/my",
          pathList: ["/customer/services/my"],
          icon: <BsBoxSeam />,
        },
      ],
    },
    {
      title: "Payments",
      icon: <FiDollarSign />,
      path: "/customer/payments",
      pathList: ["/customer/payments"],
      subNav: [
        {
          title: "Payment History",
          path: "/customer/payments/history",
          pathList: ["/customer/payments/history"],
          icon: <BsCreditCard />,
        },
        {
          title: "Payment Methods",
          path: "/customer/payments/methods",
          pathList: ["/customer/payments/methods"],
          icon: <BsCreditCard />,
        },
      ],
    },
    {
      title: "Messages",
      icon: <FiMessageSquare />,
      path: "/customer/messages",
      pathList: ["/customer/messages"],
    },
    {
      title: "Profile",
      icon: <FiUser />,
      path: "/profile",
      pathList: ["/profile"],
    },
    {
      title: "Settings",
      icon: <FiSettings />,
      path: "/customer/settings",
      pathList: ["/customer/settings"],
    },
  ],

  supplier: [
    {
      title: "Dashboard",
      icon: <FiHome />,
      path: "/supplier-dashboard",
      pathList: ["/supplier-dashboard"],
    },
    {
      title: "Bookings Management",
      icon: <BsClipboardCheck />,
      path: "/supplier/booking-management",
      // pathList: ["/supplier/bookings"],
      // subNav: [
      //   {
      //     title: "New Requests",
      //     path: "/supplier/bookings/requests",
      //     pathList: ["/supplier/bookings/requests"],
      //     icon: <BsBell />,
      //   },
      //   {
      //     title: "Confirmed Bookings",
      //     path: "/supplier/bookings/confirmed",
      //     pathList: ["/supplier/bookings/confirmed"],
      //     icon: <BsCart />,
      //   },
      //   {
      //     title: "Completed",
      //     path: "/supplier/bookings/completed",
      //     pathList: ["/supplier/bookings/completed"],
      //     icon: <BsCart />,
      //   },
      // ],
    },
    {
      title: "Drivers",
      icon: <BsFillCarFrontFill />,
      path: "/suppliers/drivers",
      pathList: ["/suppliers/drivers"],
    },
    {
      title: "Vehicles",
      icon: <FiTruck />,
      path: "/suppliers/vehicles",
      pathList: ["/suppliers/vehicles"],
    },
    {
      title: "Calendar",
      icon: <FiCalendar />,
      path: "/supplier/calendar",
      pathList: ["/supplier/calendar"],
    },
    {
      title: "Pricing & Route",
      icon: <FiDollarSign />,
      path: "/suppliers/pricing",
      pathList: ["/suppliers/pricing"],
    },
    {
      title: "Billing",
      icon: <BsWindow />,
      path: "/supplier/billing-details",
    },
    {
      title: "Settings",
      icon: <FiSettings />,
      path: "/suppliers/profile",
      pathList: ["/suppliers/profile"],
    },
  ],

  agency: [
    {
      title: "Dashboard",
      icon: <FiHome />,
      path: "/agency-dashboard",
      pathList: ["/agency-dashboard"],
    },
    {
      title: "Booking Management",
      icon: <BsClipboardCheck />,
      path: "/agencies/booking"
    },
    {
      title: "Sub Agencies",
      icon: <LiaAddressCard size={25} />,
      path: "/agencies/all-subagencies",
    },
    {
      title: "Calendar",
      icon: <FiCalendar />,
      path: "/agencies-calendar",
    },
    {
      title: "Billing",
      icon: <BsWindow />,
      path: "/agencies-billing-details",
      pathList: ["/agencies-billing-details"],
    },
    {
      title: "Settings",
      icon: <FiSettings />,
      path: "/agency-profile",
      pathList: ["/agency-profile"],
    },
  ],

  subagency: [
    {
      title: "Dashboard",
      icon: <FiHome />,
      path: "/subagency-dashboard",
      pathList: ["/subagency-dashboard"],
    },
    {
      title: "Booking Management",
      icon: <BsClipboardCheck />,
      path: "/sub-agency-booking"
    },
    {
      title: "Calendar",
      icon: <FiCalendar />,
      path: "/sub-agencies-calendar",
    },
    {
      title: "Billing",
      icon: <BsWindow />,
      path: "/subagency-billing-details",
      pathList: ["/subagency-billing-details"],
    },
    {
      title: "Settings",
      icon: <FiSettings />,
      path: "/sub-agency-profile",
      pathList: ["/sub-agency-profile"],
    },
  ],
};

// Function to get sidebar data based on user role
export const getSidebarDataByRole = (userRole) => {
  // Handle different case variations of subagency role
  const normalizedRole = userRole === 'subAgency' ? 'subagency' : userRole;
  return ROLE_BASED_SIDEBAR[normalizedRole] || ROLE_BASED_SIDEBAR.customer; // Default to customer if role not found
};

// Export default sidebar data (for backward compatibility)
export const SidebarData = ROLE_BASED_SIDEBAR.admin; // Default to admin sidebar