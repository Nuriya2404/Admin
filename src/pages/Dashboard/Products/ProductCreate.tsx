import { useNavigate, useParams } from "react-router-dom"
import { Button, Input, Select } from "../../../components"
import { useEffect, useState, type SubmitEvent } from "react"
import { CrudFn } from "../../../services"
import { instance } from "../../../hooks"
import { LoadingWhite } from "../../../assets/images"


const ProductCreate = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState<boolean>(false)

  const [title, setTitle] = useState<string>("")
  const [price, setPrice] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [ categoryId, setCategoryId] = useState<string | number>("")
  const [images, setImages] = useState<string>("")

  function handleSubmit(evt:SubmitEvent<HTMLFormElement>){
    setLoading(true)
    evt.preventDefault()
    const data = {title,price,description,categoryId,images:[images]}
    CrudFn(`/products`, data, navigate, setLoading, id)
  }

  useEffect(() => {
    if(id){
      instance.get(`/products/${id}`).then(res => {
        setTitle(res.data.title)
        setPrice(res.data.price)
        setCategoryId(res.data.category.id)
        setDescription(res.data.description)
        setImages(res.data.images[0])
      })
    }
  },[])
    return (
        <div className="min-h-screen bg-slate-900 text-white p-6!">
          <form onSubmit={handleSubmit} autoComplete="off">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-semibold">New Product</h1>
            <Button extraClass="!w-25" type="submit">
              {loading ? <img className="scale-[1.2]" src={LoadingWhite} alt="Loading" width={30} height={30}/> : "Saqlash"}
            </Button>
        </div>
         <div className="bg-white/5 w-150 mx-auto p-6 rounded-2xl ring-1 ring-white/10 flex flex-col gap-5">
         <label className="text-xs text-slate-300">Title
         <Input value={title} setValue={setTitle} extraClass="!bg-slate-200 !text-black mt-2" name="title" type="text" placeholder="New Product" />
       </label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs text-slate-300">Price
           <Input value={price} setValue={setPrice} extraClass="!bg-slate-200 !text-black mt-2" name="price" type="text" placeholder="Price" />
         </label>
        <label className="text-xs text-slate-300">Category
         <Select value={categoryId} setValue={setCategoryId} extraClass="!bg-slate-200 mt-2 !p-2.5 !text-black" />
        </label>
       </div>
          <label className="text-xs text-slate-300">Description
        <Input value={description} setValue={setDescription} extraClass="!bg-slate-200 !text-black mt-2" name="description" type="text" placeholder="Description" />
       </label>
          <label className="text-xs text-slate-300">Image URL
        <Input value={images} setValue={setImages} extraClass="!bg-slate-200 !text-black mt-2" name="images" type="text" placeholder="https://placehold.co/600x400" />
      </label>
     </div>
    </form>
     </div>
    )
}

export default ProductCreate