const CategoryCard = ({ category }) => {
  return (
    <div className="flex flex-col items-center text-center cursor-pointer group min-w-[100px]">
      <div className="w-20 h-20 rounded-full border-2 border-gray-200 group-hover:border-primary-500 transition-colors mb-3 overflow-hidden">
        <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
      </div>
      <h3 className="text-sm font-medium text-text-primary group-hover:text-primary-500 transition-colors">
        {category.name}
      </h3>
    </div>
  )
}

export default CategoryCard