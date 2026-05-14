import { useState } from 'react';
import './Proyectos.css';

export default function Proyectos() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  const projectsData = [
    {
      //venta y fabricacion de cajas secas y refrigeradas.
      id: 1,
      name: 'Cajas secas y refrigeradas',
      type: '',
      image: 'public/proyectos/CajaSeca1.jpeg',
      images: ['/carroceria1.jpg', '/carroceria4.jpg', '/carroceria5.jpg'],
      description: 'Sistema de almacenamiento hermético de última generación, diseñado para mantener condiciones óptimas de humedad y temperatura en ambientes industriales.',
      specs: [
        'Material: Acero galvanizado 2mm',
        'Dimensiones: 2.5m x 1.8m x 1.5m',
        'Capacidad: 5000 kg',
        'Sistema de ventilación inteligente',
        'Cerraduras de seguridad industrial',
        'Recubrimiento anticorrosivo'
      ]
    },
    {
      //venta y fabricacion de cajas canaleras refrigeradas.
      id: 2,
      name: 'Cajas canaleras refrigeradas',
      type: '',
      image: '/public/proyectos/CajaCanalera1.jpeg',
      images: ['/carroceria2.jpg', '/carroceria3.jpg', '/carroceria4.jpg'],
      description: 'Remolque de alta resistencia con sistemas de seguridad avanzados, ideal para transporte de carga pesada en terrenos diversos.',
      specs: [
        'Capacidad de carga: 10 toneladas',
        'Ejes de acero reforzado',
        'Sistema de frenos hidráulicos',
        'Plataforma antideslizante',
        'Luces LED de seguridad',
        'Sistema de amortiguación independiente'
      ]
    },
    {
      //venta e instalacion de rampas hidraulicas para carga y descarga.
      id: 3,
      name: 'Rampas hidraulicas para carga y descarga',
      type: '',
      image: '/public/proyectos/Rampa1.jpeg',
      images: ['/carroceria3.jpg', '/carroceria5.jpg', '/carroceria1.jpg'],
      description: 'Solución integral de distribución y logística con tecnología de rastreo en tiempo real y gestión automatizada de inventario.',
      specs: [
        'Rastreo GPS en tiempo real',
        'Capacidad: 200 unidades',
        'Sistema de gestión automático',
        'Compatibilidad con múltiples formatos',
        'Reportes analíticos inteligentes',
        'Integración con sistemas ERP'
      ]
    },
    {
      //venta y fabricacion de estaquitas de redilas
      id: 4,
      name: 'Estaquitas de redilas',
      type: '',
      image: '/public/proyectos/Estaquita1.jpeg',
      images: ['/carroceria4.jpg', '/carroceria1.jpg', '/carroceria3.jpg'],
      description: 'Plataforma multimodal para transporte eficiente que combina seguridad y versatilidad en distintos tipos de carga.',
      specs: [
        'Estructura reforzada de alta dureza',
        'Compatibilidad con contenedores estándar',
        'Superficie antideslizante',
        'Sistema de anclaje rápido',
        'Acceso de carga optimizado'
      ]
    },
    {
      //recorte y alargado de chasis para camiones y remolques.
      id: 5,
      name: 'Alargamiento de chasis para camiones y remolques',
      type: '',
      image: '/public/proyectos/RecorteYAlargadoChasis1.jpeg',
      images: ['/carroceria5.jpg', '/carroceria2.jpg', '/carroceria4.jpg'],
      description: 'Unidad refrigerada de alta eficiencia diseñada para el transporte seguro de productos perecederos en rutas largas.',
      specs: [
        'Aislamiento termoacústico avanzado',
        'Control de temperatura digital',
        'Puertas laterales de acceso rápido',
        'Sistema de monitoreo remoto',
        'Diseño resistente a impactos'
      ]
    },
    {
      //venta e instalacion de equipos de aire acondicionado para camiones de personal publico y/o privado.
      id: 6,
      name: 'Venta e instalacón de equipos de aire acondicionado Spheros',
      type: '',
      image: '/public/proyectos/AireAcondicionado1.jpeg',
      images: ['/carroceria2.jpg', '/carroceria3.jpg', '/carroceria4.jpg'],
      description: 'Servicio integral de instalación y mantenimiento de neumáticos industriales para flotas de transporte pesado.',
      specs: [
        'Neumáticos de alta durabilidad',
        'Revisión preventiva periódica',
        'Alineación y balanceo profesional',
        'Montaje en sitio',
        'Garantía extendida'
      ]
    }
    //venta e instalacion de plataformas para carga
  ];

  const visibleProjects = Array.from({ length: 3 }, (_, index) => projectsData[(slideIndex + index) % projectsData.length]);

  const handleCardClick = (project) => {
    setSelectedProject(project);
    setCarouselIndex(0);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setCarouselIndex(0);
  };

  const handlePrevImage = () => {
    if (!selectedProject?.images) return;
    setCarouselIndex((current) =>
      (current - 1 + selectedProject.images.length) % selectedProject.images.length
    );
  };

  const handleNextImage = () => {
    if (!selectedProject?.images) return;
    setCarouselIndex((current) =>
      (current + 1) % selectedProject.images.length
    );
  };

  const handlePrevSlide = () => {
    setSlideIndex((current) => (current - 1 + projectsData.length) % projectsData.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((current) => (current + 1) % projectsData.length);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  return (
    <section id="proyectos" className="proyectos-section">
      <div className="proyectos-container">
        <h2 className="proyectos-title">Nuestros Proyectos</h2>
        <p className="proyectos-subtitle">Soluciones para el transporte de carga</p>

        <div className="proyectos-slider">
          <button
            type="button"
            className="slider-nav-btn prev"
            onClick={handlePrevSlide}
            aria-label="Proyecto anterior"
          >
            ‹
          </button>

          <div className="proyectos-grid">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="proyecto-card"
                onClick={() => handleCardClick(project)}
              >
                <div className="proyecto-image-container">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="proyecto-image"
                  />
                  <div className="proyecto-overlay">
                    <p className="overlay-text">Ver detalles</p>
                  </div>
                </div>
                <div className="proyecto-content">
                  <h3 className="proyecto-name">{project.name}</h3>
                  <p className="proyecto-type">{project.type}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="slider-nav-btn next"
            onClick={handleNextSlide}
            aria-label="Siguiente proyecto"
          >
            ›
          </button>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={handleBackdropClick}
        >
          <div className="modal-content">
            <button
              className="modal-close-btn"
              onClick={handleCloseModal}
              aria-label="Cerrar modal"
            >
              ×
            </button>

            <div className="modal-header">
              <h2>{selectedProject.name}</h2>
              <span className="modal-type">{selectedProject.type}</span>
            </div>

            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="modal-carousel">
                <div className="carousel-image-wrapper">
                  <img
                    src={selectedProject.images[carouselIndex]}
                    alt={`${selectedProject.name} imagen ${carouselIndex + 1}`}
                  />
                </div>

                <div className="carousel-controls">
                  <button
                    type="button"
                    className="carousel-nav-btn"
                    onClick={handlePrevImage}
                    aria-label="Imagen anterior"
                  >
                    ‹
                  </button>
                  <span>
                    {carouselIndex + 1} / {selectedProject.images.length}
                  </span>
                  <button
                    type="button"
                    className="carousel-nav-btn"
                    onClick={handleNextImage}
                    aria-label="Siguiente imagen"
                  >
                    ›
                  </button>
                </div>

                <div className="carousel-thumbs">
                  {selectedProject.images.map((image, index) => (
                    <button
                      key={image + index}
                      type="button"
                      className={`carousel-thumb ${index === carouselIndex ? 'active' : ''}`}
                      onClick={() => setCarouselIndex(index)}
                      aria-label={`Seleccionar imagen ${index + 1}`}
                    >
                      <img src={image} alt={`${selectedProject.name} miniatura ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="modal-description">
              {selectedProject.description}
            </p>

            <div className="modal-specs">
              <h3>Especificaciones Técnicas</h3>
              <ul>
                {selectedProject.specs.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>

            <button
              className="modal-action-btn"
              onClick={handleCloseModal}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
