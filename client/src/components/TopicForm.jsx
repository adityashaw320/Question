import React, { useState } from 'react'
import { motion } from "motion/react";

const TopicForm = () => {

  const [topic,setTopic] = useState("")
  const [classlevel, setClassLevel]= useState("")
  const [examType, setExamType]= useState("")
  const [reviseMode, setReviseMode]= useState(false)
  const [includeDiagram, setIncludeDiagram]= useState(false)
  const [includeCharts, setIncludeCharts]= useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="bg-linear-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10  rounded-2xl p-6 space-y-4 shadow-[0_25px_60px_rgba(0,0,0,0.75)]"
    >
      
      <input
        type="text"
        placeholder="Enter a topic (e.g., 'World War II')"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white
        placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
        onChange={(e)=>setTopic(e.target.value)}
        value={topic}
      />

      <input
        type="text"
        placeholder="Class Level (e.g., 'Class 10')"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white
        placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
        onChange={(e)=>setClassLevel(e.target.value)}
        value={classlevel}
      />

      <input
        type="text"
        placeholder="Exam Type (e.g., 'Mid-terms')"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white
        placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
        onChange={(e)=>setExamType(e.target.value)}
        value={examType}
      />

    </motion.div>
  )
}


function Toggle({lable, checked, onChange}){
  return(
    <div className="flex items-center gap-4 cursor-pointer select-none" onClick={onChange}>

      <motion.div
      animate ={{ backgroundColor: checked ? "#4ade80" : "#e5e7eb" }}
      transition={{duration: 0.25}}
      className='relative w-12 h-6 rounded-full border border-white/20 backdrop-blur-lg'
      >

        <motion.div
        animate={{ x: checked ? 24 : 0 }}
        transition={{ duration: 0.25 }}
        className='absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md'
        />

      </motion.div>

    </div>
  )
}

export default TopicForm
