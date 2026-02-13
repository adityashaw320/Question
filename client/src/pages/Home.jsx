import React from 'react'
import Navbar from '../components/Navbar'
import { motion, scale } from "motion/react";
import img from '../assets/img1.png'
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate()
  return (
    <div className=' min-h-screen overflow-hidden bg-white text-black'>
      <Navbar/>

      {/* Top  */}
      <section className='max-w-7xl mx-auto px-8 pt-18 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center'>

        <div className="">

          <motion.div 
          initial={{opacity:0, x:-60}}
          animate={{opacity:1, x:0}}
          transition={{duration:0.7}}
          whileHover={{rotateX:6 , rotateY:-6, scale:1.05}}
          className="transform-gpu"
          style={{transformStyle:'preserve-3d'}}
          >

            {/* Your AI-Powered Study Buddy for Exam Success! */}
          
          <motion.h1
           className='text-4xl lg:text-5xl font-extrabold leading-tight bg-linear-to-br from-black/90 via-black/60 to-black/90 bg-clip-text text-transparent'
          whileHover={{y: -4}}
          style={{
            transform:'translateZ(40px)',
            textShadow:'0 18px 40px rgba(0,0,0,0.25)'
          }}
          >
              Your AI-Powered Study Buddy for Exam Success!
          </motion.h1>

          <motion.p
          whileHover={{y: -2}}
          className='mt-6 text-md max-w-md bg-linear-to-br from-gray-700 via-gray-500/80 to-gray-700 bg-clip-text text-transparent'
          style={{
            transform:'translateZ(40px)',
            textShadow:'0 18px 40px rgba(0,0,0,0.25)'
          }}
          >
              Say goodbye to exam stress with our AI-powered notes and revision tool. Unlock your full potential and ace your exams with ease!
          </motion.p>
          
          <motion.button
                      onClick={() => navigate('/notes')}
                      whileHover={
                          {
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
                      className="mt-7 px-10 py-3 rounded-xl flex items-center gap-3 bg-linear-to-br from-black/90 via-black/80 to-black/90 border border-white/10 text-white font-semibold shadow-[0_20px_45px_rgba(0,0,0,0.7)] cursor-pointer">
                          
                          Get Started
                      </motion.button>

          </motion.div>

        </div>

        
           <motion.div 
          initial={{opacity:0, x:60}}
          animate={{opacity:1, x:0}}
          transition={{duration:0.7}}
          whileHover={{
            y: -12,
            rotateX:8,
            rotateY:-8,
            scale:1.05}}
          className="transform-gpu"
          style={{transformStyle:'preserve-3d'}}
          >
            
            <div className="overflow-hidden">
              <img src={img} alt="img" 
              style={{transform: 'translateZ(35px)'}}
              />
            </div>

          </motion.div>
        

      </section>

      {/* Bootom */}
      <section className='max-w-6xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10'>
          
          <Feature icon='📘' title='AI-Powered Notes' des='Generate smart, personalized study notes with AI assistance.'/>
          <Feature icon='🧠' title='Intelligent Revision' des='Revise smarter with AI-generated quizzes and flashcards.'/>
          <Feature icon='⏰' title='Time Management' des='Optimize your study schedule with AI-driven time management.'/>
          <Feature icon='📊' title='Performance Insights' des='Track your progress and get AI-powered performance insights.'/>

         
      </section>

      <Footer/>
      
    </div>
  )
}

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

export default Home
