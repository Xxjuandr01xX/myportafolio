import fotoImg from '../assets/WhatsApp Image 2026-03-19 at 10.03.56 PM.jpeg';

const HeaderTop = () => {

    const Properties: React.CSSProperties = {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        color: 'white',
        fontSize: '1.5rem',
        fontFamily: 'Roboto, sans-serif',
    }

    return (
        <header className="row clearfix d-flex justify-content-center p-4 animate-fade-in-up" style={Properties}>
            {/*Foto y descripcion*/}
            <div className="col-md-4 d-flex justify-content-center">
                <img
                    src={fotoImg}
                    alt="Foto de perfil"
                    className="img-fluid rounded-circle avatar-hover"
                    style={{ width: '180px', height: '200px', marginTop: '12px', marginRight: '5px', marginBottom: '10px', objectFit: 'cover' }}
                />
            </div>
            <div className="col-md-7 text-center">
                <h5 className="mt-3 fw-bold">Ing. Juan Diego Rincon Urdaneta</h5>
                <p className="lead" style={{ fontSize: '15px' }}>
                    <strong><span className="bi bi-code-slash p-2 rounded-pill bg-dark bg-opacity-75 text-success me-1"></span> Fullstack Developer</strong>
                </p>
                <p className="lead d-flex flex-wrap align-items-center justify-content-center gap-2" style={{ fontSize: '15px' }}>
                    <span className="bi bi-envelope-at-fill p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn"> jd.rincon021@gmail.com</span>
                    <a href="https://drive.google.com/file/d/1ZNpqP8OohezQpAwsBVrw3qW5W8h0Y4y5/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                        <span className="bi text-white bi-file-earmark-person p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn"></span>
                    </a>
                    <a href="https://github.com/Xxjuandr01xX" target="_blank" rel="noopener noreferrer">
                        <span className="bi text-white bi-github p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn"></span>
                    </a>
                    <a href="https://www.linkedin.com/in/juan-diego-rincón-urdaneta-459a94187" target="_blank" rel="noopener noreferrer">
                        <span className="bi text-white bi-linkedin p-2 rounded-pill bg-dark bg-opacity-75 social-icon-btn"></span>
                    </a>
                </p>
                <p className="lead" style={{ fontSize: '15px' }}> <strong><span className="bi bi-geo-alt-fill p-2 rounded-circle bg-dark bg-opacity-75 text-danger me-1"></span></strong> Maracaibo, Zulia, Venezuela</p>
            </div>
        </header>
    )
}

export default HeaderTop