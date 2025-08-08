import { Link } from 'react-router-dom'
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import './ProductCard.css'
import toast from 'react-hot-toast';

export default function ProductCard({product}) {
      const dispatch = useDispatch();
    
      const addProduct = (product) => {
        dispatch(addCart(product));
      };
  return (
    <>
            <div className="d-flex justify-content-center align-items-center flex-wrap product-card" id={product.id}>
                <img className='product-image' src={product.image} alt="" />
                <div className="d-flex justify-content-start align-items-center flex-wrap">
                    <p className="heading">{product.name}</p>
                    <p><strong>Name:</strong> {product.title}</p>
                    {/*<p><strong>Description:</strong> {product.description.substring(0, 90)}...</p>*/}
                    <p><strong>Price:</strong> ${product.price}</p>
                    <p><strong>Size: </strong> 
                        <select name="size" id="">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                        </select>
                    </p>
                    <div className="d-flex w-100 justify-content-evenly align-items-center flex-wrap">
                        {/*<Link to={"/product/" + product.id} className="button w-100 text-center" >Buy Now</Link>*/}
                        {/* Here should be the product count if it equal 0 show Out of Stock but the api didn't has product count */}
                        {false?<h6>Out of Stock</h6>:<button className="button w-100 text-center" onClick={() => {
                        toast.success("Added to cart");
                        addProduct(product);
                        }} >Add To Cart</button>}
                    </div>
                    
                </div>
            </div>
    </>
  )
}