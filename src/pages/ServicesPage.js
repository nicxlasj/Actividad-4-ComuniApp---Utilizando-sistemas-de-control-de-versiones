import { useState, useEffect } from 'react';
import { getItems } from '../services/servicesService';
import ServiceCard from '../components/ServiceCard';
import Navbar from '../components/Navbar';

function ServicesPage() {
  const [items, setItems] = useState([]);
  useEffect(()=> {
    const unsub = getItems(setItems);
    return () => unsub();
  }, []);

  const featuredServices = [
    {
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      title: 'Consultoría Empresarial',
      category: 'Negocios',
      description: 'Ofrecemos asesoramiento especializado para optimizar tus procesos internos, aumentar la productividad y mejorar la rentabilidad de tu empresa. Nuestro equipo de expertos analiza cada aspecto de tu negocio para proporcionar soluciones personalizadas.'
    },
    {
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop',
      title: 'Desarrollo de Software',
      category: 'Tecnología',
      description: 'Creamos soluciones tecnológicas a medida para satisfacer tus necesidades específicas. Desde aplicaciones móviles hasta sistemas empresariales complejos, nuestro equipo de desarrolladores utiliza las últimas tecnologías para entregar productos de alta calidad.'
    },
    {
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
      title: 'Marketing Digital',
      category: 'Marketing',
      description: 'Potencia tu presencia en línea con estrategias de marketing digital efectivas. Gestionamos redes sociales, campañas publicitarias, SEO y contenido para aumentar tu alcance y convertir visitantes en clientes fieles de tu marca.'
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      title: 'Gestión de Proyectos',
      category: 'Gestión',
      description: 'Implementamos metodologías ágiles y tradicionales para asegurar que tus proyectos se entreguen a tiempo y dentro del presupuesto. Coordinamos equipos, recursos y plazos para lograr resultados excepcionales en cada iniciativa.'
    },
    {
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
      title: 'Contabilidad y Finanzas',
      category: 'Finanzas',
      description: 'Servicios contables completos para mantener tus finanzas en orden. Manejamos contabilidad, declaraciones de impuestos, nóminas y análisis financiero para que puedas enfocarte en hacer crecer tu negocio con tranquilidad.'
    }
  ];

  return (
    <>
      <Navbar
        userName="Juan Pérez"
        userAvatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Juan"
      />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-6">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.title}
              image={service.image}
              title={service.title}
              category={service.category}
              description={service.description}
            />
          ))}
          <div className="flex flex-col gap-6">
            {items.map(item=> (
              <ServiceCard
                key={item.id}
                image={item.img_ser}
                title={item.nom_ser}
                category={item.ide_cat}
                description={item.des_ser}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default ServicesPage;
