import { useEffect, useState } from "react"
import type { ProductsType } from "../../../@types"
import { useNavigate } from "react-router-dom"
import { debounce,instance } from "../../../hooks"
import { Button, FilterNotFound, Loading, PATH,ProductCard,Select,Input } from "../../../components"


const Products = () => {
    const navigate = useNavigate()
    const [products,setProducts] = useState<ProductsType[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    // Filter
    const [searchValue, setSearchValue] = useState<string>("")
    const title = debounce(searchValue, 800)
    const [categoryId, setCategoryId] = useState<number | string>("")

    useEffect(() => {
        instance.get(`/products`, { params: {title, categoryId}}).then(res => setProducts(res.data.splice(0, 30))).finally(() => setLoading(false))
    },[title, categoryId])
   
    return (
        <div className="p-5">
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-7.5">
                <Input value={searchValue} setLoading={setLoading} setValue={setSearchValue} extraClass="bg-slate-200! py-3.5! text-black! w-[300px]!" name="search" placeholder="Qidirish" type="text"/>
                <Select value={categoryId} setLoading={setLoading} setValue={setCategoryId} extraClass="bg-slate-200! text-black! w-[300px]!"/>
            </div>
            <Button onClick={() => navigate(PATH.productsCreate)} extraClass="w-[100px]!" type="button">Create</Button>
            </div>
             {loading ? <Loading/> : <ul className="flex justify-between gap-5 flex-wrap mt-5">
                {products.length ? products.map(item => <ProductCard key={item.id} item={item}/>) : <FilterNotFound/>}
            </ul>}
        </div>
    )
}

export default Products