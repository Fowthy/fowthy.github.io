import { motion } from "framer-motion";

import { styles } from "../styles";
import { services, steps } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I can do for you</p>
        <h2 className={styles.sectionHeadText}>Services.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I have worked in web development since 2019 and hold a bachelor's degree
        in Software Engineering from Fontys University of Applied Sciences. I
        take projects from the first idea to a running product, and I am
        available part time or full time.
      </motion.p>

      <div className='mt-12 grid md:grid-cols-2 gap-6'>
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            variants={fadeIn("up", "tween", index * 0.1, 0.5)}
            className='green-pink-gradient p-[1px] rounded-[20px]'
          >
            <div className='bg-tertiary rounded-[20px] p-7 h-full'>
              <h3 className='text-white text-[22px] font-bold'>
                {service.title}
              </h3>
              <p className='mt-3 text-secondary text-[16px] leading-[27px]'>
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeIn("up", "tween", 0.2, 0.5)} className='mt-20'>
        <h3 className='text-white font-bold text-[30px]'>How I work</h3>
        <ol className='mt-8 grid md:grid-cols-2 xl:grid-cols-4 gap-8'>
          {steps.map((step) => (
            <li key={step.title} className='border-t-2 border-[#915EFF] pt-4'>
              <h4 className='text-white font-semibold text-[18px]'>
                {step.title}
              </h4>
              <p className='mt-2 text-secondary text-[15px] leading-[25px]'>
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </motion.div>
    </>
  );
};

export default SectionWrapper(About, "services");
