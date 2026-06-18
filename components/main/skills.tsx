import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";
import { 
  BACKEND_ENGINEERING_SKILL, 
  DISTRIBUTED_SYSTEMS_SKILL, 
  DATABASES_STORAGE_SKILL, 
  CLOUD_DEVOPS_SKILL, 
  OBSERVABILITY_RELIABILITY_SKILL, 
  AI_DATA_ENGINEERING_SKILL 
} from "@/constants";

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-5 sm:gap-7 md:gap-9 h-full relative overflow-hidden py-10 sm:py-14 md:py-18 lg:py-22 xl:py-26 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 w-full scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center gap-5 sm:gap-7 md:gap-9">
      <h1 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10 text-center">
        My Skills
      </h1>

      {/* <SkillText /> */}

      {/* Backend Engineering */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          Backend Engineering
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {BACKEND_ENGINEERING_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Distributed Systems */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          Distributed Systems
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {DISTRIBUTED_SYSTEMS_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Databases & Storage */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          Databases & Storage
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {DATABASES_STORAGE_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Cloud & DevOps */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          Cloud & DevOps
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {CLOUD_DEVOPS_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Observability & Reliability */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          Observability & Reliability
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {OBSERVABILITY_RELIABILITY_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* AI & Data Engineering */}
      <div className="w-full flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center">
          AI & Data Engineering
        </h3>
        <div className="flex flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {AI_DATA_ENGINEERING_SKILL.map((skill, index) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      </div>
    </section>
  );
};
