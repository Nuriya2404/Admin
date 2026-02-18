import toast from "react-hot-toast"
import { instance } from "../hooks"
import type { Dispatch, SetStateAction, SubmitEvent } from "react"
import { PATH } from "../components"
import type { NavigateFunction } from "react-router-dom"

export const LoginFn = (setLoading:Dispatch<SetStateAction<boolean>>,evt:SubmitEvent<HTMLFormElement>,setToken:Dispatch<SetStateAction<string>>) => {
  setLoading(true)
  evt.preventDefault()
    const data = {
      email:evt.target.email.value,
      password:evt.target.password.value
    }
    instance.post("/auth/login", data).then(res => {
      toast.success("Muvaffaqiyatli kirdingiz")
      setTimeout(() => {
        setToken(res.data.access_token)
      },1500)
    }).catch(() => toast.error("Bunday foydalanuvchi topilmadi!")).finally(() => setLoading(false))
}
export const RegisterFn = (setLoading:Dispatch<SetStateAction<boolean>>,evt:SubmitEvent<HTMLFormElement>,navigate:NavigateFunction) => {
   setLoading(true)
        evt.preventDefault()
        const data = {
            email:evt.target.email.value,
            password:evt.target.password.value,
            name:`${evt.target.firstname.value} ${evt.target.lastname.value}`,
            role:"admin",
            avatar: "https://www.afisha.uz/uploads/media/2024/04/f2b09d1e065f1c55cc039aff80bdef6f_l.jpg"

        }
        instance.post("/users/", data).then(res => {
            toast.success(`Muvaffaqiyatli ${res.data.name} qoshildi`)
            setTimeout(() => {
                navigate(PATH.home)
            },1500)
        }).catch(() => toast.error("Xatolik bor!")).finally(() => setLoading(false))
}
export const CrudFn = (URL:string, data:any, navigate:NavigateFunction, setLoading:Dispatch<SetStateAction<boolean>>,id:string | undefined) => {
  if(id){
    instance.put(`${URL}/${id}`, data).then(() => {
      toast.success("Muvaffaqiyatli ozgartirdingiz")
      setTimeout(() => navigate(-1), 1000)
    }).catch(() => toast.error("Xatolik bor!")).finally(() => setLoading(false))
  }
  else{
    instance.post(URL, data).then(() => {
      toast.success("Muvaffaqiyatli qoshildi")
      setTimeout(() => navigate(-1), 1000)
    }).catch(() => toast.error("Xatolik bor!")).finally(() => setLoading(false))
  }
}



