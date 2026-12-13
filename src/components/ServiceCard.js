function ServiceCard({ image, title, category, description, alt }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100 hover:shadow-2xl transition delay-75 duration-300 ease-in-out hover:-translate-y-3">
      <div className="w-72 h-full flex-shrink-0">
        <img src={image} alt={alt || title} className="w-full h-full object-cover cursor-pointer" />
      </div>
      <div className="p-6 flex flex-col justify-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3"><strong>{title}</strong></h2>
        <span className="inline-block bg-green-600 text-white text-sm px-3 py-1 rounded-full mb-3 w-fit">{category}</span>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default ServiceCard;
