import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTachometerAlt,
  FaFileAlt,
  FaUsers,
  FaBug,
  FaTimes,
} from "react-icons/fa";

const defaultMenuItems = [
  {
    label: "Overview",
    path: "/overview",
    Icon: () => <FaTachometerAlt className="w-4 h-4" />,
  },
  {
    label: "Report Management",
    path: "/reports",
    Icon: () => <FaFileAlt className="w-4 h-4" />,
  },
  {
    label: "User Management",
    path: "/users",
    Icon: () => <FaUsers className="w-4 h-4" />,
  },
  {
    label: "Report Issue",
    path: "/report-issue",
    Icon: () => <FaBug className="w-4 h-4" />,
  },
];

export default function Sidebar({ items, isOpen, setIsOpen }) {
  const menuItems = items && items.length ? items : defaultMenuItems;

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        initial={{ x: -200 }}
        animate={{ x: 0 }}
        className="hidden lg:block w-64 bg-white shadow-lg p-2 min-h-screen"
      >
        <ul className="space-y-2">
          {menuItems.map(({ label, Icon, path }, i) => (
            <li key={i}>
              <Link
                to={path}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:text-violet-700 hover:bg-purple-100 transition"
              >
                <span className="text-gray-500">
                  <Icon />
                </span>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg p-4 z-50 lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-700">Menu</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-red-500"
                >
                  <FaTimes size={20} />
                </button>
              </div>
              <ul className="space-y-2">
                {menuItems.map(({ label, Icon, path }, i) => (
                  <li key={i}>
                    <Link
                      to={path}
                      onClick={() => setIsOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:text-violet-700 hover:bg-purple-100 transition"
                    >
                      <span className="text-gray-500">
                        <Icon />
                      </span>
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
