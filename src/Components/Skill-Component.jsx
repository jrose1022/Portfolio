function SkillsComponent() {
  const skills = [
    { name: 'JavaScript', color: '#b21ef7ff' },
    { name: 'React', color: '#3fa9c6ff' },
    { name: 'HTML5', color: '#e44d26' },
    { name: 'CSS3', color: '#264de4' },
    { name: 'Java', color: '#3776ab' },
    { name: 'C#', color: '#2ea454ff' },
    { name: 'Git', color: '#842191ff' },
  ];

  return (
    <div className="skills-wrapper">
      <h2>Languages & Technologies</h2>
      <div className="skills-list">
        {skills.map((skill) => (
          <span 
            key={skill.name} 
            className="skill-badge" 
            style={{ backgroundColor: skill.color + '33', color: skill.color }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default SkillsComponent;
