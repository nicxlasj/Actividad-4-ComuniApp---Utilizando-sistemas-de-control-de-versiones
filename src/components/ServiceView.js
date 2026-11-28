function ServiceView() {
  const serviceObject = {
    serviceName: 'Paseador de perros',
    categoryName: 'Generales',
    serviceDescription: 'Se pasean perros en el barrio gran granada Lorem ipsum dolor sit, amet consectetur adipisicing elit. Enim aperiam assumenda autem quas cupiditate, perferendis accusamus, optio dolores magnam incidunt expedita repellat quasi debitis totam error porro molestiae? Rem, quis.',
    serviceImage: 'https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/portadas_relaciona_4_3/public/node/article/field_image/Fotograf%C3%ADa%20del%20IDPYBA.jpg?h=042dbf4a&itok=gwvJGEe_'
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <aside className="lg:col-span-2 order-2 lg:order-1">
          <div className="space-y-4 lg:mt-24">
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop" alt="Limpieza" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Limpieza del hogar</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop" alt="Jardinería" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Jardinería</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=300&fit=crop" alt="Cocina" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Cocina a domicilio</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop" alt="Mantenimiento" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Mantenimiento</p>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-8 order-1 lg:order-2 mt-20">
          <img
            src={serviceObject.serviceImage}
            alt={serviceObject.serviceName}
            className="w-full h-64 md:h-96 object-cover rounded-xl mb-6 mt-4"
          />

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {serviceObject.serviceName}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600 mb-8">
            <p>{serviceObject.serviceDescription}</p>
          </div>

          <section className="border-t pt-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Comentarios</h2>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-semibold">M</div>
                  <div>
                    <p className="font-medium text-gray-900">María García</p>
                    <p className="text-sm text-gray-500">Hace 2 días</p>
                  </div>
                </div>
                <p className="text-gray-700">Excelente servicio, muy profesionales y puntuales. Recomendado!</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-semibold">J</div>
                  <div>
                    <p className="font-medium text-gray-900">Juan Pérez</p>
                    <p className="text-sm text-gray-500">Hace 1 semana</p>
                  </div>
                </div>
                <p className="text-gray-700">Muy buen trato con las mascotas, mi perro quedó muy feliz.</p>
              </div>
            </div>
          </section>
        </main>

        <aside className="lg:col-span-2 order-3">
          <div className="space-y-4 lg:mt-24">
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://www.sosasistencia.com/wp-content/uploads/2022/10/Pintura-pared-min-scaled.jpg" alt="Pintura" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Pintura</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop" alt="Electricista" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Electricista</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://www.sosasistencia.com/wp-content/uploads/2020/05/instalacion-valvula-salida-sanitario.jpg" alt="Plomería" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Plomería</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-square rounded-lg overflow-hidden mb-2">
                <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&h=300&fit=crop" alt="Mudanzas" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-sm text-center text-gray-700 font-bold">Mudanzas</p>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

export default ServiceView;
