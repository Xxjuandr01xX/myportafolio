const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="animate-fade-in-up animate-delay-2">
      <div/>
      <div className="row clearfix d-flex align-items-center justify-content-center p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <div className="col-md-5 text-center text-md-start mb-2 mb-md-0">
          <p className="mb-0 text-white" style={{ fontSize: '0.85rem' }}>
            &copy; {currentYear} Juan Diego Rincón Urdaneta
          </p>
          <small className="text-white-50">Fullstack Developer</small>
        </div>
        <div className="col-md-5 text-center text-md-end">
          <div className="d-flex justify-content-center justify-content-md-end gap-2">
            <a href="https://github.com/Xxjuandr01xX" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <span className="bi bi-github text-white p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn d-inline-flex"></span>
            </a>
            <a href="https://www.linkedin.com/in/juan-diego-rincón-urdaneta-459a94187" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <span className="bi bi-linkedin text-white p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn d-inline-flex"></span>
            </a>
            <a href="https://drive.google.com/file/d/1ZNpqP8OohezQpAwsBVrw3qW5W8h0Y4y5/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="Currículum">
              <span className="bi bi-file-earmark-person text-white p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn d-inline-flex"></span>
            </a>
            <a href="mailto:jd.rincon021@gmail.com" aria-label="Email">
              <span className="bi bi-envelope-at-fill text-white p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn d-inline-flex"></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
