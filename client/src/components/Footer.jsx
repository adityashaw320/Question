import React from "react";
import { motion, scale } from "motion/react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import axios from "axios";
import { serverUrl } from "../App";


const Footer = () => {

    const navigate = useNavigate()

    const dispatch = useDispatch();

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="z-10 mx-6 mb-6 mt-24 rounded-2xl bg-linear-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10 px-6 py-4 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap8 items-start">
        <motion.div
          whileHover={{ rotateX: 6, rotateY: -6 }}
          className="flex flex-col gap-4 transform-gpu"
          style={{ transformStyle: "preserve-3d" }}>
          <div
            className="flex items-center gap-3 cursor-pointer"
            style={{ transform: "translateZ(20px)" }}>
            <img src={logo} alt="Logo" className="h-9 w-9 object-contain" />

            <span
              className="text-lg font-semibold  bg-linear-to-br from-white via-gray-300 to-white bg-clip-text text-transparent"
              style={{ textShadow: "0 6px 18px rgba(0,0,0,0.4)" }}>
              PrepPilot
              <span className="text-gray-400 ml-0.5">AI</span>
            </span>
          </div>
          <p className="text-sm text-gray-300 max-w-sm">
            PrepPilot AI helps students to generate smart AI notes, diagrams and
            PDFs for their exams.
          </p>
        </motion.div>

        <div className="text-center">

            <h1 className="text-sm text-white font-semibold mb-2">Quick Links</h1>
            <ul className="text-gray-300 text-sm space-y-2">
                <li 
                onClick={()=>navigate('/notes')} 
                className="hover:text-white transition-colors cursor-pointer">
                  Notes
                  </li>
                <li 
                onClick={()=>navigate('/history')}
                className="hover:text-white transition-colors cursor-pointer">
                History
                </li>
                <li 
                onClick={()=>navigate('/pricing')}
                className="hover:text-white transition-colors cursor-pointer">
                Add Credits
                </li>
            </ul>

        </div>

          
        <div className="text-center">

            <h1 className="text-sm text-white font-semibold mb-2">Support & Account</h1>
            <ul className="text-gray-300 text-sm space-y-2">
                <li 
                onClick={()=>navigate('/auth')} 
                className="hover:text-white transition-colors cursor-pointer">
                  SignIn
                  </li>
                <li 
                onClick={handleSignOut}
                className=" text-red-400 hover:text-red-300 transition-colors cursor-pointer">
                SignOut
                </li>
                <li 
                className="hover:text-white transition-colors cursor-pointer">
                support@preppilot.com
                </li>
            </ul>

        </div>

      </div>

      <div className="my-6 h-px bg-white/10"/>
      <p className="text-center text-sm text-gray-400">© {new Date().getFullYear()} PrepPilot AI. All rights reserved.</p>

    </motion.div>
  );
};

export default Footer;
