import skillsData from '../data/skills.json';

type SkillsCardProps = {
  name?: string;
  nivel: string;
  icono: string;
}

const SKILL_GRADIENTS = [
  ['#072d8d', '#0a4fba'],
  ['#5b21b6', '#8b5cf6'],
  ['#1e3a8a', '#3b82f6'],
  ['#0d6e6e', '#14a3a3'],
];

function getGradient(index: number): string {
  const [c1, c2] = SKILL_GRADIENTS[index % SKILL_GRADIENTS.length];
  return `linear-gradient(135deg, ${c1}, ${c2})`;
}

function AddicionalSkillsContainer({ name, nivel, icono, index }: SkillsCardProps & { index: number }) {
  return (
    <div className={`animate-fade-in-up animate-delay-${Math.min(index + 3, 10)}`}>
      <div className="card rounded-0 border-0 shadow-lg overflow-hidden hover-lift">
        <div className="card-body p-0">
          <div className="row g-0 align-items-stretch">
            <div
              className="col-3 d-flex align-items-center justify-content-center text-white"
              style={{ background: getGradient(index), minHeight: '90px' }}
            >
              <i className={`${icono} fs-3 icon-bounce`}></i>
            </div>
            <div className="col-9 p-3 d-flex flex-column justify-content-center bg-dark bg-opacity-80">
              <h6 className="mb-1 fw-bold text-white">{name ?? 'Habilidad'}</h6>
              <span className="badge bg-white bg-opacity-10 text-white border border-light border-opacity-25 rounded-1 px-2 py-1 badge-interactive align-self-start" style={{ fontSize: '0.75rem' }}>
                {nivel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const AddicionalSkillsPage = () => {
  const skills = skillsData.skills as SkillsCardProps[];

  return (
    <div className="row clearfix d-flex justify-content-center mb-4 g-3 p-2 mt-2 animate-fade-in-up animate-delay-2">
      <hr className="hr-gradient" />

      <h4 className="d-flex align-items-center gap-3 flex-wrap text-start mt-4 mb-4 text-white">
        <span className="bi bi-lightning-charge-fill me-2 icon-bounce"></span> Tecnologías
        <span className="badge bg-primary bg-opacity-25 text-white border border-primary border-opacity-25 rounded-1 fs-6 fw-normal px-3 py-1">
          {skills.length} {skills.length === 1 ? 'tecnología' : 'tecnologías'}
        </span>
      </h4>

      {skills.length === 0 ? (
        <div className="col-12 text-center py-5">
          <i className="bi bi-cpu display-1 text-white-50 mb-3 d-block"></i>
          <p className="text-white-50 fs-5">No hay tecnologías registradas aún.</p>
        </div>
      ) : (
        <div className="row clearfix d-flex justify-content-center g-3">
          {skills.map((skill, index) => (
            <div key={`${skill.name ?? 'skill'}-${index}`} className="col-md-6">
              <AddicionalSkillsContainer {...skill} index={index} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddicionalSkillsPage;
