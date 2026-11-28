import { useState } from 'react';
import { createItem } from '../services/servicesService';
import { Link } from 'react-router-dom';
function CreateServicePage() {
  const [createServiceObj, setCreateServiceObj] = useState({
    serviceName: '',
    serviceDescription: '',
    serviceImage: '',
    categoryName: ''
  });
  const [showModal, setShowModal] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setCreateServiceObj({ ...createServiceObj, [name]: value });
  }

  function onSubmit(event) {
    event.preventDefault();
    let sendObj = {
      'des_ser': createServiceObj.serviceDescription,
      'ide_cat': createServiceObj.categoryName,
      'nom_ser': createServiceObj.serviceName,
      'img_ser': createServiceObj.serviceImage
    };
    createItem(sendObj);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  return (
    <>
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Crear Nuevo Servicio</h1>

        <form onSubmit={onSubmit} className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="serviceName" className="text-gray-700 font-medium">Nombre del Servicio</label>
              <input
                type="text"
                id="serviceName"
                name="serviceName"
                placeholder="ej. Consultoría Empresarial"
                value={createServiceObj.serviceName}
                onChange={handleChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="serviceDescription" className="text-gray-700 font-medium">Descripción de Servicio</label>
              <input
                type="text"
                id="serviceDescription"
                name="serviceDescription"
                placeholder="Describe detalladamente tu servicio..."
                value={createServiceObj.serviceDescription}
                onChange={handleChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="serviceImage" className="text-gray-700 font-medium">Imagen de Servicio</label>
              <input
                type="text"
                id="serviceImage"
                name="serviceImage"
                placeholder="https://ejemplo.com/imagen.jpg"
                value={createServiceObj.serviceImage}
                onChange={handleChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="categoryName" className="text-gray-700 font-medium">Categoría</label>
              <input
                type="text"
                id="categoryName"
                name="categoryName"
                placeholder="ej. Negocios, Tecnología, Marketing..."
                value={createServiceObj.categoryName}
                onChange={handleChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Crear Servicio
              </button>
              <button
                type="reset"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium"
              >
                <Link to='/services'>Volver al Home</Link>
                
              </button>
            </div>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/30 backdrop-blur-sm flex items-center justify-center z-50" onClick={closeModal}>
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">¡Servicio Creado!</h2>
              <p className="text-gray-600 mb-6">El servicio ha sido creado correctamente.</p>
              <button
                onClick={closeModal}
                className="bg-blue-600 text-white py-2 px-8 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CreateServicePage;
