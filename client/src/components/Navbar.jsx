import React, { useState } from "react";
import { AnimatePresence, motion, scale } from "motion/react";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";

const Navbar = () => {
  const { userData } = useSelector((state) => state.user);
  const credit = userData?.credit || 0;
  const [showCredit, setShowCredit] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSignOut = async () => {
    try {
      await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true });
      dispatch(setUserData(null));
      navigate("/auth");
    } catch (error) {
      console.log("Signout failed");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative z-20 mx-6 mt-6 rounded-2xl bg-linear-to-br from-black/90 to-black/90 backdrop-blur-2xl border border-white/10 
    shadow-[0_22px_55px_rgba(0,0,0,0.75)] 
    flex items-center justify-between px-8 py-4">
      <div className="flex items-center gap-3">
        <img src={logo} alt="logo" className="w-10 h-10 rounded-full" />

        <span className="text-lg hidden md:block font-semibold text-white">
          PrepPilot <span className="text-gray-400 ">AI</span>
        </span>
      </div>

      <div className="flex items-center gap-6 relative">
        <div className="relative ">
          <motion.div
            onClick={() => {
              setShowCredit(!showCredit);
              setShowProfile(false);
            }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm text-white font-medium shadow-md cursor-pointer">
            <span className="text-xl">💎</span>
            <span className="">{credit}</span>

            <motion.span
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.97 }}
              className="ml-2 h-5 w-5 flex items-center justify-center rounded-full bg-white  text-xs font-bold shadow-md">
              ➕
            </motion.span>
          </motion.div>

          <AnimatePresence>
            {showCredit && (
              <motion.div
                onClick={() => setShowCredit(false)}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-[-50px]  mt-6 w-64 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-4 text-white">
                <h4 className="text-lg font-semibold mb-2">Buy Credits</h4>

                <p className="text-sm text-gray-300 mb-4">
                  Use credits to generate AI Notes, Diagram & PDFs.
                </p>

                <motion.button
                  onClick={() => {
                    setShowCredit(false);
                    navigate("/pricing");
                  }}
                  a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="w-full px-4 py-2 rounded-lg bg-linear-to-br from-white to-gray-200 text-black font-semibold shadow-md">
                  Buy Now
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative ">
          <motion.div
            onClick={() => {
              setShowProfile(!showProfile);
              setShowCredit(false);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm text-white font-medium shadow-md cursor-pointer">
            <span className="text-lg">
              {userData?.name.slice(0, 1).toUpperCase()}
            </span>
          </motion.div>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                onClick={() => setShowProfile(false)}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0  mt-6 w-52 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-4 text-white">
                <MenuItems
                  text="History"
                  onClick={() => {setShowProfile(false); navigate("/history")}}
                />
                <div className="h-px bg-white/10 mx-3" />
                <MenuItems text="sign out" red onClick={handleSignOut} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

function MenuItems({ text, onClick, red }) {
  return (
    <div
      onClick={onClick}
      className={`
            w-full text-left px-5 py-3 text-sm transition-colors rounded-lg cursor-pointer
            ${
              red
                ? "text-red-500 hover:bg-red-500/10"
                : "text-gray-200 hover:bg-white/10"
            }
            
            `}>
      {text}
    </div>
  );
}

export default Navbar;
