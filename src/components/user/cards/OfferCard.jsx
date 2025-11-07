const OfferCard = ({ offer }) => {
  return (
    <div className="card card-hover">
      <div className="flex">
        <div className="w-32 flex-shrink-0">
          <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-4 flex-1">
          <h3 className="font-semibold text-text-primary mb-2">{offer.title}</h3>
          <p className="text-sm text-text-secondary mb-3">{offer.description}</p>
          <div className="bg-primary-50 text-primary-600 px-3 py-1 rounded-md text-sm font-medium inline-flex items-center">
            <span className="mr-1">Use code:</span>
            <span className="font-bold">{offer.code}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OfferCard