import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import TopicForm from "../components/TopicForm";

const Notes = () => {
  const { userData } = useSelector((state) => state.user);
  const credit = userData?.credit || 0;
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 px-6 py-8">
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className=" mb-10 rounded-2xl 
        bg-black/80 backdrop-blur-xl 
        border border-white/10 
        px-6 py-4
        shadow-[0_20px_45px_rgba(0,0,0,0.6)] items-start
        flex md:items-center justify-between gap-4 flex-col md:flex-row">
        <div onClick={() => navigate("/")} className="cursor-pointer">
          <h1 className="text-2xl font-bold bg-linear-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
            PrepPilot AI
          </h1>

          <p className="text-sm text-gray-300 mt-1">
            Ai-Powered exam-orinted notes & revision
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button className="flex items-center gap-1 px-3 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm">
            <span className="text-xl">💎</span>
            <span className="">{credit}</span>

            <motion.span
              onClick={() => navigate("/pricing")}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.97 }}
              className="ml-2 h-5 w-5 flex items-center justify-center rounded-full bg-white  text-xs font-bold shadow-md">
              ➕
            </motion.span>
          </button>

          <button 
          onClick={()=>navigate('/history')}
          className="px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center gap-2">
            📚 Your Notes
          </button>
        </div>
      </motion.header>

      <motion.div
      className="mb-12"
      >
        <TopicForm />
      </motion.div>

    </div>
  );
};

export default Notes;
