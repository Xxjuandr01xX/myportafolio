import { useEffect, useState, useMemo, useCallback } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import projectsData from '../data/projects.json';

type ProjectsCardProps = {
    title: string;
    description: string;
    image: string;
    github?: string;
    link?: string;
    tags?: string[];
    tag?: string[];
}

type ProjectsData = {
    projects: Record<string, ProjectsCardProps>;
}

const PROJECTS_PER_PAGE = 5;

const GRADIENT_COLORS = [
    ['#072d8d', '#0a4fba'],
    ['#5b21b6', '#8b5cf6'],
    ['#0d6e6e', '#14a3a3'],
    ['#b45309', '#d97706'],
];

function getPlaceholderGradient(index: number): string {
    const [c1, c2] = GRADIENT_COLORS[index % GRADIENT_COLORS.length];
    return `linear-gradient(135deg, ${c1}, ${c2})`;
}

const SkeletonCard = () => (
    <div className="col-12 mb-4">
        <div className="card rounded-0 border-0 shadow-lg overflow-hidden">
            <div className="card-body p-0">
                <div className="row g-0 align-items-stretch">
                    <div className="col-md-4" style={{ minHeight: '220px' }}>
                        <div className="placeholder-glow h-100 bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center">
                            <span className="placeholder col-8 bg-secondary" style={{ height: '40px' }}></span>
                        </div>
                    </div>
                    <div className="col-md-8 p-4 d-flex flex-column justify-content-center">
                        <div className="placeholder-glow">
                            <span className="placeholder col-5  mb-3 d-block" style={{ height: '20px' }}></span>
                            <span className="placeholder col-12 bg-secondary mb-2 d-block" style={{ height: '14px' }}></span>
                            <span className="placeholder col-10 bg-secondary mb-2 d-block" style={{ height: '14px' }}></span>
                            <span className="placeholder col-7 bg-secondary d-block" style={{ height: '14px' }}></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

function ProjectsCardContainer({ title, description, image, github, link, tags, tag, index }: ProjectsCardProps & { index: number }) {
    const projectTags = tags ?? tag ?? [];
    const [imageError, setImageError] = useState(false);
    const showPlaceholder = !image || imageError;

    return (
        <div className={`animate-fade-in-up animate-delay-${Math.min(index + 4, 8)}`}>
            <div className="card rounded-0 border-0 shadow-lg overflow-hidden hover-lift">
                <div className="card-body p-0">
                    <div className="row g-0 align-items-stretch h-100">
                        <div className="col-md-4 col-lg-4 position-relative overflow-hidden card-img-zoom" style={{ minHeight: '220px' }}>
                            {showPlaceholder ? (
                                <div
                                    className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-white p-4"
                                    style={{ background: getPlaceholderGradient(index), minHeight: '220px' }}
                                >
                                    <i className="bi bi-code-slash fs-1 mb-2 opacity-75 icon-bounce"></i>
                                    <span className="fw-bold opacity-60 text-uppercase text-center" style={{ fontSize: '0.7rem', letterSpacing: '2px' }}>
                                        {title}
                                    </span>
                                </div>
                            ) : (
                                <img
                                    src={image}
                                    className="w-100 h-100"
                                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                                    alt={title}
                                    loading="lazy"
                                    onError={() => setImageError(true)}
                                />
                            )}
                        </div>
                        <div className="col-md-8 col-lg-8 text-white p-3 p-md-4 d-flex flex-column justify-content-between bg-dark bg-opacity-80">
                            <div>
                                <h4 className="fw-bold mb-3">{title}</h4>
                                <p className="mb-3 text-white-50 text-clamp-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                                    {description}
                                </p>
                                {projectTags.length > 0 && (
                                    <div className="d-flex flex-wrap gap-2 mb-3">
                                        {projectTags.map((t, tagIndex) => (
                                            <span key={tagIndex} className="badge bg-white bg-opacity-10 text-white border border-light border-opacity-25 rounded-1 px-2 py-1 font-monospace badge-interactive" style={{ fontSize: '0.8rem' }}>
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="d-flex flex-wrap gap-2 pt-3 border-top border-light border-opacity-10">
                                {github && (
                                    <a
                                        href={github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline-light rounded-0 px-3 social-icon-btn"
                                        aria-label={`Ver código en GitHub de ${title}`}
                                    >
                                        <i className="bi bi-github me-2"></i>GitHub
                                    </a>
                                )}
                                {link && (
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary rounded-0 px-3 fw-semibold social-icon-btn btn-glow"
                                        aria-label={`Ver proyecto ${title}`}
                                    >
                                        <i className="bi bi-box-arrow-up-right me-2"></i>Ver Proyecto
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const ProjectsPage = () => {
    const [projects, setProjects] = useState<ProjectsCardProps[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState<string | null>(null);

    useEffect(() => {
        const data = projectsData as ProjectsData;
        setProjects(Object.values(data.projects));
        setIsLoading(false);
    }, []);

    const allTags = useMemo(() => {
        const tagSet = new Set<string>();
        projects.forEach(p => {
            (p.tags ?? p.tag ?? []).forEach(t => tagSet.add(t));
        });
        return Array.from(tagSet).sort();
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (!activeFilter) return projects;
        return projects.filter(p => {
            const tags = p.tags ?? p.tag ?? [];
            return tags.includes(activeFilter);
        });
    }, [projects, activeFilter]);

    const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);

    const paginatedProjects = useMemo(() => {
        const start = (currentPage - 1) * PROJECTS_PER_PAGE;
        return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
    }, [filteredProjects, currentPage]);

    const handleFilter = useCallback((tag: string | null) => {
        setActiveFilter(tag);
        setCurrentPage(1);
    }, []);

    const pageNumbers = useMemo(() => {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }, [totalPages]);

    if (isLoading) {
        return (
            <div className="row clearfix d-flex justify-content-center mb-4 p-2 mt-2 animate-fade-in-up animate-delay-3">
                <hr className="hr-gradient" />
                <h3 className="mb-4 mt-4 text-white d-flex align-items-center gap-3 flex-wrap">
                    <span className="bi bi-columns-gap me-2 icon-bounce"></span> Proyectos
                    <span className="badge bg-primary bg-opacity-25 text-white border border-primary border-opacity-25 rounded-1 fs-6 fw-normal px-3 py-1">
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Cargando...
                    </span>
                </h3>
                {[1, 2, 3, 4].map((i) => (
                    <SkeletonCard key={`skeleton-${i}`} />
                ))}
            </div>
        );
    }

    return (
        <div className="row clearfix d-flex justify-content-center mb-4 p-2 mt-2 animate-fade-in-up animate-delay-2">
            <hr className="hr-gradient" />

            <h3 className="mb-4 mt-4 text-white d-flex align-items-center gap-3 flex-wrap">
                <span className="bi bi-columns-gap me-2 icon-bounce"></span> Proyectos
                {projects.length > 0 && (
                    <span className="badge bg-primary bg-opacity-25 text-white border border-primary border-opacity-25 rounded-1 fs-6 fw-normal px-3 py-1">
                        {activeFilter
                            ? `${filteredProjects.length}/${projects.length} proyectos`
                            : `${projects.length} ${projects.length === 1 ? 'proyecto' : 'proyectos'}`
                        }
                    </span>
                )}
            </h3>

            {allTags.length > 1 && (
                <div className="d-flex flex-wrap gap-2 mb-4 animate-fade-in-up animate-delay-3">
                    <button
                        className={`badge rounded-0 px-3 py-2 border badge-interactive ${!activeFilter ? 'filter-chip-active' : 'bg-white bg-opacity-10 text-white border-light border-opacity-25'}`}
                        onClick={() => handleFilter(null)}
                        style={{ fontSize: '0.8rem', cursor: 'pointer', border: '1px solid' }}
                    >
                        Todos
                    </button>
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            className={`badge rounded-0 px-3 py-2 border badge-interactive ${activeFilter === tag ? 'filter-chip-active' : 'bg-white bg-opacity-10 text-white border-light border-opacity-25'}`}
                            onClick={() => handleFilter(tag)}
                            style={{ fontSize: '0.8rem', cursor: 'pointer', border: '1px solid' }}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            )}

            {filteredProjects.length === 0 ? (
                <div className="col-12 text-center py-5 animate-fade-in-up animate-delay-4">
                    <i className="bi bi-search display-1 text-white-50 mb-3 d-block"></i>
                    <p className="text-white-50 fs-5 mb-3">
                        No se encontraron proyectos con la etiqueta <strong className="text-white">"{activeFilter}"</strong>
                    </p>
                    <button
                        className="btn btn-outline-light rounded-0 px-4"
                        onClick={() => handleFilter(null)}
                    >
                        <i className="bi bi-x-lg me-2"></i>Ver todos
                    </button>
                </div>
            ) : (
                paginatedProjects.map((project, index) => (
                    <div className="col-12 mb-4" key={`${project.title}-${index}`}>
                        <ProjectsCardContainer {...project} index={index} />
                    </div>
                ))
            )}

            {totalPages > 1 && filteredProjects.length > 0 && (
                <div className="d-flex justify-content-center align-items-center gap-2 mt-3 animate-fade-in-up">
                    <button
                        className={`btn btn-outline-light rounded-0 d-inline-flex align-items-center gap-1 ${currentPage === 1 ? 'disabled opacity-50' : ''}`}
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        aria-label="Página anterior"
                        style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    {pageNumbers.map(page => (
                        <button
                            key={page}
                            className={`btn rounded-0 ${page === currentPage ? 'page-btn-active' : 'btn-outline-light'}`}
                            onClick={() => setCurrentPage(page)}
                            style={{ minWidth: '40px' }}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        className={`btn btn-outline-light rounded-0 d-inline-flex align-items-center gap-1 ${currentPage === totalPages ? 'disabled opacity-50' : ''}`}
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        aria-label="Página siguiente"
                        style={{ cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProjectsPage;
