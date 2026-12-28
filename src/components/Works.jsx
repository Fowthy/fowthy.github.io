import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { featuredProject, projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const Tags = ({ tags }) => (
  <ul className='mt-5 flex flex-wrap gap-2'>
    {tags.map((tag) => (
      <li
        key={tag}
        className='text-[13px] text-[#dfd9ff] bg-primary rounded-full px-3 py-1'
      >
        {tag}
      </li>
    ))}
  </ul>
);

const FeaturedProject = ({
  name,
  kind,
  description,
  role,
  tags,
  image,
  imageAlt,
  link,
  builderLink,
}) => (
  <motion.article
    variants={fadeIn("up", "tween", 0.1, 0.6)}
    className='mt-12 bg-tertiary rounded-2xl overflow-hidden grid lg:grid-cols-[1.35fr_1fr]'
  >
    <a href={link} target='_blank' rel='noreferrer' className='flex items-center bg-[#0a0a0a]'>
      <img
        src={image}
        alt={imageAlt}
        width='1200'
        height='750'
        loading='lazy'
        className='w-full h-auto'
      />
    </a>
    <div className='p-7 sm:p-9'>
      <p className='text-secondary text-[15px]'>{kind}</p>
      <h3 className='mt-1 text-white font-bold text-[32px]'>{name}</h3>
      <p className='mt-4 text-white-100 text-[16px] leading-[27px]'>
        {description}
      </p>
      <p className='mt-4 text-secondary text-[15px] leading-[25px]'>{role}</p>
      <Tags tags={tags} />
      <div className='mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold'>
        <a
          className='text-white underline underline-offset-4'
          href={link}
          target='_blank'
          rel='noreferrer'
        >
          Visit the shop
        </a>
        <a
          className='text-white underline underline-offset-4'
          href={builderLink}
          target='_blank'
          rel='noreferrer'
        >
          Try the T-shirt builder
        </a>
      </div>
    </div>
  </motion.article>
);

const ProjectCard = ({
  index,
  name,
  kind,
  description,
  tags,
  image,
  link,
  linkLabel,
}) => (
  <motion.article
    variants={fadeIn("up", "tween", (index % 3) * 0.1, 0.5)}
    className='bg-tertiary p-6 rounded-2xl flex flex-col'
  >
    <div className='flex items-center gap-4'>
      {image && (
        <img
          src={image}
          alt=''
          loading='lazy'
          className='w-14 h-14 rounded-xl object-cover shrink-0'
        />
      )}
      <div>
        <h3 className='text-white font-bold text-[20px] leading-7'>{name}</h3>
        <p className='text-secondary text-[14px]'>{kind}</p>
      </div>
    </div>
    <p className='mt-4 text-white-100 text-[15px] leading-[25px]'>
      {description}
    </p>
    <Tags tags={tags} />
    {link && (
      <a
        className='mt-auto pt-5 text-white font-semibold underline underline-offset-4 w-fit'
        href={link}
        target='_blank'
        rel='noreferrer'
        aria-label={`${linkLabel}: ${name}`}
      >
        {linkLabel}
      </a>
    )}
  </motion.article>
);

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Selected work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        Most of my recent work is private software for companies, so it is not
        shown here. These are projects I can show.
      </motion.p>

      <FeaturedProject {...featuredProject} />

      <div className='mt-7 grid md:grid-cols-2 xl:grid-cols-3 gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
