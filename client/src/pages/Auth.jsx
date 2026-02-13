import React from "react";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axios from 'axios'
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const Auth = () => {
    const dispatch = useDispatch()

    const handdleGoogleAuth = async () => {
        try {
            const response = await signInWithPopup(auth, provider)
            const User = response.user
            const name = User.displayName
            const email = User.email

            const result = await axios.post(serverUrl + '/api/auth/google',
                {name, email},
                {withCredentials:true})
            dispatch(setUserData(result.data))  
        } catch (error) {
            console.log(error);
            
        }
    }

  return (
    <div className="min-h-screen overflow-hidden bg-white text-black px-8">
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto mt-5 rounded-2xl 
        bg-black/80 backdrop-blur-xl 
        border border-white/10 
        px-6 py-4
        shadow-[0_20px_45px_rgba(0,0,0,0.6)]">

        <h1 className="text-2xl font-bold bg-linear-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
          PrepPilot AI
        </h1>

        <p className="text-sm text-gray-300 mt-1">
          Ai-Powered exam-orinted notes & revision
        </p>
      </motion.header>

      <main className="max-w-6xl mx-auto py-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}>

            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight bg-linear-to-br from-black/90 via-black/60 to-black/90 bg-clip-text text-transparent">
            Unlock smart <br/> Ai Notes
            </h1>

            <motion.button
            onClick={handdleGoogleAuth}
            whileHover={
                {
                    y:10,
                    rotateX:8,
                    rotateY:-8,
                    scale:1.07
                }
            }
            whileTap={{scale:0.97}}
            transition={
                {
                    type:'spring',
                    stiffness:200,
                    damping:18,
                }
            }
            className="mt-8 px-10 py-3 rounded-xl flex items-center gap-3 bg-linear-to-br from-black/90 via-black/80 to-black/90 border border-white/10 text-white font-semibold shadow-[0_20px_45px_rgba(0,0,0,0.7)]">
                <FcGoogle size={22} />
                Continue With Google
            </motion.button>

            <p className="mt-6 max-w-xl text-lg bg-linear-to-br from-gray-700 via-gray-500/80 to-gray-700 bg-clip-text text-transparent">
            You get <span className="font-semibold ">100 Free credits</span> to create exam notes, charts, graphs and download clean PDFs - instantly using AI.
            </p>

            <p className="mt-4 text-sm text-gray-500">Start with 100 free credits * Upgrade anytime for more credits * Instant access</p>


          </motion.div>

        {/* RIGTH CONTENT */}

        <div className="grid grid-cols-2 lg:grid-cols-2 gap-6">
            <Feature icon="🎁" title="50 Free Credits " des="Start with 50 credits to generate notes without paying."/>
            <Feature icon="📘" title="Exam Notes" des="High-yield, revison-ready Exam-oriented notes."/>
            <Feature icon="📁" title="Project NOtes" des="Well-structured documentation for assigments & project."/>
            <Feature icon="📊" title="Chart & Graph" des="Auto generate diagram, charts and flow graphs."/>
            <Feature icon="⬇️" title="Free PDF Download" des="Download clean, printable PDFs instant."/>

        </div>

      </main>
    </div>
  );
};

function Feature ({icon, title, des}){
    return(
        <motion.div
        whileHover={
                {
                    y:-12,
                    rotateX:8,
                    rotateY:-8,
                    scale:1.07
                }
            }
        transition={
                {
                    type:'spring',
                    stiffness:200,
                    damping:18,
                }
            }
            style={{transformStyle:'preserve-3d'}}
        className="relative rounded-2xl p-4 bg-linear-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.7)] text-white">

            <div className="relative z-10 " style={{transform:'translateZ(30px)'}}>
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{des}</p>
            </div>

            
        </motion.div>
    )
}

export default Auth;
