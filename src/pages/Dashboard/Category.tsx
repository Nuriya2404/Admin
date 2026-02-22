import { useEffect, useState } from "react"
import type { CategoryType } from "../../@types"
import { instance } from "../../hooks"
import { Loading } from "../../components"
import CategoryCard from "../../components/CategoryCard"

const CategorySection = () => {
  const [categories, setCategories] = useState<CategoryType[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    setLoading(true)
    instance.get("/categories").then(res => setCategories(res.data)).finally(() => setLoading(false))
  }, [])

  return (
    <>
    <div className="p-5 bg-purple-600/30  rounded-full -top-20 -left-20">
      {loading ? (<Loading />) : (
          <div className="flex gap-5">
          {categories.map(item => (<CategoryCard key={item.id} item={item} />))}
        </div>
      )}

    <div className="p-10 items-center justify-center">
    <h1 className="text-indigo-600 p-1 text-center shadow-2xl bg-indigo-100/15 rounded-2xl text-[25px] shadow-indigo-800 font-sans">Category</h1>
    <p className="text-indigo-950 text-center text-[20px] justify-center mx-auto pt-10 w-175">“Bizning kategoriyalarimiz bilan osonlikcha kerakli mahsulotni toping. Har bir bo'lim sizning ehtiyojlaringiz uchun tanlangan eng yaxshi variantlarni taklif qiladi.”</p>
    </div>
    </div>
    </>
  )
}
export default CategorySection
