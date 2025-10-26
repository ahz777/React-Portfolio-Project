import "./About.css";

const About = () => {
  const skills = [
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Redux",
    "Node.js",
    "Express.js",
    "TailwindCSS",
    "Bootstrap",
  ];

  return (
    <section className="about">
      <div className="about-profile">
        <div
          className="about-image"
          role="img"
          aria-label="Profile illustration"
        />
        <div>
          <h2>About Me</h2>
          <p>
            Computer Science graduate with strong programming skills in C++, Python, and JavaScript, and practical
            experience in building full-stack web applications using React.js and Node.js. Skilled in software testing
            and technical coordination, with proven problem-solving abilities and a commitment to continuous learning.
            Motivated to contribute within collaborative teams and deliver impactful, user-focused solutions.
          </p>
        </div>
      </div>

      <div className="about-details">
        <div>
          <h3>Technical Skills</h3>
          <div className="about-skills">
            {skills.map((skill) => (
              <span
                key={skill}
                className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3>Education</h3>
          <div className="about-education">
            <div>
              <h4>B.S. in Computer Science</h4>
              <p>Higher Technological Institute 2023</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
