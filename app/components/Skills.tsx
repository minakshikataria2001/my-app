const skills = ["HTML", "CSS", "React"];

export function Skills() {
  return (
    <section id="skills" className="py-12 px-4 text-center">
      <h2 className="text-3xl md:text-5xlfont-bold">My skills</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {skills.map((skill)=>(
            <div key={skill} className="border rounded-lg px-6 py-4">
                {skill}
            </div>
        ))}
      </div>
    </section>
  );
}