import { useState, useEffect } from 'react';
import { getItems } from '../services/servicesService';
import { Link } from 'react-router-dom';

function ServicesPage() {
  const [localidadesOpen, setLocalidadesOpen] = useState(false);
  const [categoriasOpen, setCategoriasOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [items, setItems] = useState([]);
    useEffect(()=> {
      const unsub = getItems(setItems);
      return () => unsub();
    }, []);

  const userMenuOptions = [
    'Publicar un servicio',
    'Mis servicios',
    'Configuración',
    'Cerrar sesión'
  ];

  const localidades = [
    'Ciudadela Colsubsidio',
    'Gran Granada',
    'Morato',
    'Chico Alto',
    'Cedritos'
  ];

  const categorias = [
    'Negocios',
    'Tecnología',
    'Marketing',
    'Gestión',
    'Finanzas',
    'Salud',
    'Educación'
  ];

  function toggleDropdown(field) {
    if (field === 'localidades') {
      setLocalidadesOpen(!localidadesOpen);
      setCategoriasOpen(false);
      setUserMenuOpen(false);
    } else if (field === 'categorias') {
      setCategoriasOpen(!categoriasOpen);
      setLocalidadesOpen(false);
      setUserMenuOpen(false);
    } else {
      setUserMenuOpen(!userMenuOpen);
      setLocalidadesOpen(false);
      setCategoriasOpen(false);
    }
  }

  function closeDropdowns() {
    setLocalidadesOpen(false);
    setCategoriasOpen(false);
    setUserMenuOpen(false);
  }

  return (
    <>
      <nav className="bg-white shadow-md px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-bold text-blue-600">ComuniApp</span>
            <ul className="flex gap-6 text-gray-600 relative">
              <li><a href="/" className="hover:text-blue-600 transition">Inicio</a></li>
              <li>
                <button onClick={() => toggleDropdown('localidades')} onBlur={closeDropdowns} className="hover:text-blue-600 transition flex items-center gap-1">
                  Localidades
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {localidadesOpen && (
                  <ul className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-40 z-50">
                    {localidades.map((localidad) => (
                      <li key={localidad}><a href="/" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{localidad}</a></li>
                    ))}
                  </ul>
                )}
              </li>
              <li>
                <button onClick={() => toggleDropdown('categorias')} onBlur={closeDropdowns} className="hover:text-blue-600 transition flex items-center gap-1">
                  Categorías
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {categoriasOpen && (
                  <ul className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-40 z-50">
                    {categorias.map((categoria) => (
                      <li key={categoria}><a href="/" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{categoria}</a></li>
                    ))}
                  </ul>
                )}
              </li>
              <li><a href="/" className="hover:text-blue-600 transition">Contacto</a></li>
            </ul>
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar servicios..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
              <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-3 relative">
            <button onClick={() => toggleDropdown('userMenu')} onBlur={() => setTimeout(closeDropdowns, 150)} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2 rounded-lg transition">
              <span className="text-gray-700 font-medium">Juan Pérez</span>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Juan" alt="Usuario" className="w-10 h-10 rounded-full border-2 border-blue-500" />
            {userMenuOpen && (
              <ul className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-48 z-50">
                {userMenuOptions.map((option) => (
                  <li key={option}>
                    {option === 'Publicar un servicio' ? (
                        <Link to="/save-service" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{option}</Link>
                    ) : (
                      <a href="/" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{option}</a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
            <div className="w-72 h-full flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop" alt="Consultoría Empresarial" className="w-full h-full object-cover cursor-pointer" />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>Consultoría Empresarial</strong></h2>
              <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">Negocios</span>
              <p className="text-gray-600 leading-relaxed">Ofrecemos asesoramiento especializado para optimizar tus procesos internos, aumentar la productividad y mejorar la rentabilidad de tu empresa. Nuestro equipo de expertos analyze cada aspecto de tu negocio para proporcionar soluciones personalizadas.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
            <div className="w-72 h-fukk flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop" alt="Desarrollo de Software" className="w-full h-full object-cover cursor-pointer" />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>Desarrollo de Software</strong></h2>
              <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">Tecnología</span>
              <p className="text-gray-600 leading-relaxed">Creamos soluciones tecnológicas a medida para memenuhi tus necesidades específicas. Desde aplicaciones móviles hasta sistemas empresariales complejos, nuestro equipo de desarrolladores utiliza las últimas tecnologías para entregar productos de alta calidad.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
            <div className="w-72 h-full flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop" alt="Marketing Digital" className="w-full h-full object-cover cursor-pointer" />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>Marketing Digital</strong></h2>
              <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">Marketing</span>
              <p className="text-gray-600 leading-relaxed">Potencia tu presencia en línea con estrategias de marketing digital efectivas. Gestionamos redes sociales, campañas publicitarias, SEO y contenido para aumentar tu alcance y convertir visitantes en clientes faithfuls de tu marca.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
            <div className="w-72 h-full flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop" alt="Gestión de Proyectos" className="w-full h-full object-cover cursor-pointer" />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>Gestión de Proyectos</strong></h2>
              <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">Gestión</span>
              <p className="text-gray-600 leading-relaxed">Implementamos metodologías ágiles y tradicionales para asegurar que tus proyectos se entreguen a tiempo y dentro del presupuesto. Coordinamos equipos, recursos y plazos para lograr resultados excepcionales en cada iniciativa.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
            <div className="w-72 h-full flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop" alt="Contabilidad y Finanzas" className="w-full h-full object-cover cursor-pointer" />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>Contabilidad y Finanzas</strong></h2>
              <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">Finanzas</span>
              <p className="text-gray-600 leading-relaxed">Servicios contables completos para mantener tus finanzas en orden. Manejamos contabilidad, declaraciones de impuestos, nóminas y análisis financiero para que puedas enfocarte en hacer crecer tu negocio con tranquilidad.</p>
            </div>
          </div>
          <div>
            {items.map(item=> (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
                <div className="w-72 h-full flex-shrink-0">
                  <img src={item.img_ser} alt="Contabilidad y Finanzas" className="w-full h-full object-cover cursor-pointer" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>{item.nom_ser}</strong></h2>
                  <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">{item.ide_cat}</span>
                  <p className="text-gray-600 leading-relaxed">{item.des_ser}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default ServicesPage;
