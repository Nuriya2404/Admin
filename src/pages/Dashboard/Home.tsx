import { Button } from "../../components"


const Home = () => {
    return (
        <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
           <div className="absolute w-150 h-150 bg-purple-600/30 blur-[140px] rounded-full -top-20 -left-20"/>
           <div className="absolute w-125 h-125 bg-indigo-500/30 blur-[140px] rounded-full bottom-0 right-0"/>
           <div>
           <h1 className="text-indigo-800 text-[40px] text-center">Boshqaruv paneli</h1>
           <span className="w-130 h-0.5 mt-5 block bg-indigo-500"></span>
           <div className="mt-5 items-center text-center justify-center">
             <h2 className="text-slate-600 text-[25px]">Mahsulotlar, buyurtmalar va faoliyatni <br /> real vaqtda kuzating</h2>
             <Button extraClass="p-2 mt-8 text-[19px] w-[230px]!" type="button">Mahsulot qoshish</Button>
           </div>
           </div>
    </div>
    )
}

export default Home