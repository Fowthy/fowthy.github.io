import { styles } from "../styles";
import { links } from "../constants";

const profiles = [
  { label: "LinkedIn", href: links.linkedin, icon: "/linkedin.png" },
  { label: "GitHub", href: links.github, icon: "/github.png" },
];

const Hero = () => {
  return (
    <section
      className={`relative w-full min-h-[100svh] flex items-center max-w-7xl mx-auto ${styles.paddingX} pt-28 pb-16`}
    >
      <div className='flex flex-row items-stretch gap-5'>
        <div className='flex flex-col items-center mt-5 shrink-0'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 flex-1 violet-gradient' />
        </div>

        <div>
          <h1 className={styles.heroHeadText}>
            Hi, I'm <span className='text-[#915EFF]'>Alex</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 max-w-3xl`}>
            I build internal tools, AI automation and online shops for
            businesses.
          </p>
          <p className='mt-4 text-secondary text-[17px] leading-[30px] max-w-2xl'>
            Full-stack developer in Bulgaria, working with clients remotely. I
            handle the whole project, from the database to hosting, and look
            after it once it is live.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-4'>
            <a
              href='#contact'
              className='bg-[#7c4dff] hover:bg-[#6a3df0] text-white font-bold rounded-xl py-3 px-6'
            >
              Talk about a project
            </a>
            <a
              href='#projects'
              className='border border-secondary hover:border-white text-white font-bold rounded-xl py-3 px-6'
            >
              See my work
            </a>
          </div>

          <div className='mt-8 flex items-center gap-5'>
            {profiles.map(({ label, href, icon }) => (
              <a key={label} href={href} aria-label={label} title={label}>
                <img
                  src={icon}
                  alt=''
                  className='w-10 h-10 bg-white rounded-full'
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
