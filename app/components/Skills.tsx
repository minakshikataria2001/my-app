import {Link} from "react-router";

const skills = ["HTML", "CSS", "React"];


export function Skills() {
  return (
    <section id="skills" className="py-4 px-4 text-center fade-up">
      <h2 className="text-3xl md:text-5xl font-bold">My skills</h2>
      <div className=" flex flex-wrap justify-center gap-4 mt-6">
        {skills.map((skill)=>(
            <div key={skill} className="border-2 rounded-xl px-6 py-4 cursor-pointer transition duration-300 hover:-translate-y-2 hover:border-pink-500 bg-pink-500">
                {skill}
            </div>
        ))}
      </div>
    
    </section>
  );
}