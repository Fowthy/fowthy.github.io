import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Tech = lazy(() => import("./Tech"));

const Stack = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>What I use</p>
      <h2 className={styles.sectionHeadText}>Tools.</h2>
    </motion.div>
    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className='mt-4 mb-8 text-secondary text-[17px] max-w-3xl leading-[30px]'
    >
      {technologies.map(({ name }) => name).join(", ")}.
    </motion.p>
    <Suspense fallback={<div className='h-[400px]' />}>
      <Tech />
    </Suspense>
  </>
);

export default SectionWrapper(Stack, "tools");
