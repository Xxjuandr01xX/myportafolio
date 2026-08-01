import 'bootstrap-icons/font/bootstrap-icons.css';

const SummaryPage = () => {
  return (
    <div className="row clearfix p-2 mt-2 animate-fade-in-up animate-delay-1">
      <hr className="hr-gradient" />

      <h4 className="d-flex align-items-center gap-3 flex-wrap text-start m-auto text-white mt-4 mb-4">
        <span className="bi bi-award-fill me-2 icon-bounce"></span> Acerca de Mí
      </h4>

      <div className="col-md-12 col-sm-12 mt-3">
        <div className="card rounded-0 border-0 shadow-lg overflow-hidden hover-lift">
          <div style={{ height: '4px', background: 'linear-gradient(to right, #072d8d, #0a4fba, #8b5cf6)' }} />
          <div className="card-body p-4 p-md-5 text-white bg-dark bg-opacity-80">
            <p className="lead mb-4" style={{ fontSize: '1.15rem', lineHeight: '1.8', fontWeight: '300' }}>
              Hola, soy <strong className="fw-bold text-white">Juan Diego Rincón Urdaneta</strong>. Como Ingeniero de Sistemas, ofrezco una perspectiva integral que abarca desde la primera línea de código hasta el despliegue en producción.
            </p>

            <p className="mb-4 text-white-50" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
              Mi experiencia técnica se divide en dos grandes pilares: el <strong className="text-white">Desarrollo Full-Stack</strong> (Laravel, React, PHP, JS) y la <strong className="text-white">Gestión de Infraestructura de Servidores y Redes</strong>. Diseño sistemas eficientes y me encargo de que operen en entornos seguros y de alto rendimiento utilizando tecnologías como Proxmox VE y firewalls pfSense. Me motivan los retos complejos, la optimización de bases de datos SQL y la construcción de arquitecturas tecnológicas robustas.
            </p>

            <div className="row g-3 mt-3 pt-3 border-top border-light border-opacity-10">
              <div className="col-md-6">
                <div className="row g-0 align-items-stretch rounded overflow-hidden hover-lift">
                  <div className="col-3 d-flex align-items-center justify-content-center text-white" style={{ background: 'linear-gradient(135deg, #072d8d, #0a4fba)', minHeight: '80px' }}>
                    <i className="bi bi-layers-half fs-3 icon-bounce"></i>
                  </div>
                  <div className="col-9 p-3 d-flex flex-column justify-content-center text-white">
                    <h6 className="mb-0 fw-bold">Desarrollo Full-Stack</h6>
                    <small className="text-white-50">Laravel, React, PHP, JavaScript, Odoo ERP</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="row g-0 align-items-stretch rounded overflow-hidden hover-lift">
                  <div className="col-3 d-flex align-items-center justify-content-center text-white" style={{ background: 'linear-gradient(135deg, #072d8d, #0a4fba)', minHeight: '80px' }}>
                    <i className="bi bi-hdd-network fs-3 icon-bounce"></i>
                  </div>
                  <div className="col-9 p-3 d-flex flex-column justify-content-center text-white">
                    <h6 className="mb-0 fw-bold">Infraestructura & Servidores</h6>
                    <small className="text-white-50">Proxmox VE, pfSense, Linux, SQL</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;
