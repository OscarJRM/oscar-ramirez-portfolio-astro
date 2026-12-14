import { ABOUT_ME_DATA } from "../../../../constants/about/about_me";
import AboutMeComponent from "../components/aboutMeComponent";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About_Feature() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section className="pb-16 md:px-6">
      <div className="max-w-6xl mx-auto">        
        {/* Título principal */}
        <motion.div 
          ref={titleRef}
          initial={{ opacity: 0, y: -20 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-left mb-8 sm:mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-primary-color">Me</span>
          </h2>
        </motion.div>

        {/* Grid de cards About Me*/}
        <div>
          {ABOUT_ME_DATA.map((aboutItem, index) => (
            <AboutMeComponent 
              key={index}
              data={aboutItem}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
