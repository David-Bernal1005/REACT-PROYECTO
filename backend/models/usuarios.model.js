import { pool } from "../db.js";

export const loginUser = async (req, res) => {
  try {
    
    const correo_usuario  =  req.body.correo_usuario;
    const clave_usuario  =  req.body.clave_usuario;
  
    
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE correo_usuario = ? and clave_usuario = ? ",
      [correo_usuario , clave_usuario  ]
    );

   
    if (rows.length > 0) {
      return res.status(200).json({status: true,  datos:rows , message: "cosulta  exitosa" });
    } else  {
      return res.status(200).json({ status: false, datos: [] , message: "cosulta  vacia" });
    }

  } catch (error) {
    return res.status(500).json({ message: "Error en la consulta" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
       const [rows] = await pool.query(
      "SELECT * FROM usuarios"
    );

    if (rows.length > 0) {
      return res.status(200).json({status: true,  datos:rows , message: "cosulta  exitosa" });
    } else  {
      return res.status(200).json({ status: false, datos: [] , message: "cosulta  vacia" });
    }

  } catch (error) {
    return res.status(500).json({ message: "Error en la consulta" });
  }
};


export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE id_usuario = ? ",
      [id]
    );

   
    if (rows.length > 0) {
      return res.status(200).json({status: true,  datos:rows , message: "cosulta  exitosa" });
    } else  {
      return res.status(200).json({ status: false, datos: [] , message: "cosulta  vacia" });
    }

  } catch (error) {
    return res.status(500).json({ message: "Error en la consulta" });
  }
};


export const setUser = async (req, res) => {
  try {
    const id_usuario  = req.body.id_usuario;
    const nombre_usuario  = req.body.nombre_usuario;
    const correo_usuario  =  req.body.correo_usuario;
    const clave_usuario  =  req.body.clave_usuario;
    const rol_usuario =  `user`;
    const foto_usuario  = `/images/${id_usuario}.jpg`;
    
    const rta = await pool.query(
      "insert into usuarios (id_usuario,nombre_usuario,correo_usuario,clave_usuario,rol_usuario,foto_usuario, upload_date) values (?,?,?,?,?,?,NOW())",
      [id_usuario , nombre_usuario , correo_usuario , clave_usuario , rol_usuario , foto_usuario ]
    );

   
    if (rta[0].affectedRows == 1) {
      return res.status(200).json({ status: true,  datos:[] , message: "usuario  creado con exito"  });
    } else  {
      return res.status(400).json({ status: false,  datos:[] , message: "  error al crear el usuario "  });
    }


  } catch (error) {
    return res.status(500).json({ status: false,  datos:[] , message: "error base de datos " + error});
  }
};



export const updateUser = async (req, res) => {
  try {

    const { id } = req.params;
    const nombre_usuario  = req.body.nombre_usuario;
    const correo_usuario  =  req.body.correo_usuario;
    const clave_usuario  =  req.body.clave_usuario;

  
    const rta = await pool.query(
      "update usuarios set nombre_usuario = ? , correo_usuario = ? , clave_usuario = ?  where id_usuario = ?",
      [nombre_usuario , correo_usuario , clave_usuario , id]
    );

   
    if (rta[0].changedRows == 1) {
      return res.status(200).json({ status: true,  message: "usuario actualiado correctamente" });
    } else  {
      return res.status(200).json({ status: false,  message: " error en la cosulta " });
    }

   

  } catch (error) {
    return res.status(500).json({ message: "Error en la consulta" , error });
  }
};




export const deleteUser = async (req, res) => {
  try {

    const { id } = req.params;
  
    const rta = await pool.query(
      "delete from usuarios  where id_usuario = ?",
      [id]
    );

   
    if (rta[0].affectedRows == 1) {
      return res.status(200).json({ status: true,  message: "usuario borrado  correctamente"   });
    } else  {
      return res.status(200).json({ status: false,  message: "error en el borrado"});
    }

   

  } catch (error) {
    return res.status(500).json({ message: "Error en la consulta" , error });
  }
};






;