import type { CategoryType } from "../@types"

interface Props {
  item: CategoryType
}

const CategoryCard = ({ item }: Props) => {
  return (
    <div className="w-75 h-40 rounded-2xl overflow-hidden bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      <div className="absolute bottom-0 w-full bg-indigo-500/60 text-white border border-indigo-400/20 text-center py-2 font-semibold">
        {item.name}
      </div>
    </div>
  )
}

export default CategoryCard
