import { useEffect, useState } from "react";
import { getProducto } from "../services/productosService";
import Detalle_api from "./Detalle";
import Loading from "./Loading";

const Productos = () => { 
    const [producto, setProducto] = useState(null);
     const [loading, setLoading] = useState(true);

    useEffect(() => {
    getProducto().then((data) => {
      console.log(data)
      setProducto(data);
      setLoading(false);
    });
  }, []);
    
    
    
    return (
    <>

      {loading ? <Loading/> : producto && producto.map((item)=> <Detalle_api key={item.id_producto} producto={item}/> )}

    </>
  );
};

export default Productos;