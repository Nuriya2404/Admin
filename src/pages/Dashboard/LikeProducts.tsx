import { useSelector } from 'react-redux' 
import type { ProductsType } from '../../@types' 
import { FilterNotFound, ProductCard } from '../../components' 
 
const LikeProducts = () => { 
 const products = useSelector( 
  (state: { likeList: ProductsType[] }) => state.likeList, 
 ) 
 console.log(products) 
 
 return ( 
  <> 
   <div> 
    { 
     <ul className='flex justify-between flex-wrap gap-5 p-5'> 
      {products?.length ? (products?.map(item => <ProductCard key={item.id} item={item} />) ) : (<FilterNotFound />)} 
     </ul> 
    } 
   </div> 
  </> 
 ) 
} 
export default LikeProducts
