import { Testimonial } from "../models/Testimoniales.js";
const guardarTestimonial = async (req, res) => {
    
    //Validar que todos los campos estén llenos
    const { nombre, correo, mensaje } = req.body;
    const errores = [];

    if(nombre.trim() === '') {
        errores.push({ mensaje: 'El nombre es obligatorio' });
    }

    if(correo.trim() === '') {
        errores.push({ mensaje: 'El correo es obligatorio' });
    }else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            errores.push({ mensaje: 'Ingresa un correo electrónico válido (ej: nombre@dominio.com)' });
        }       
        if (correo.length > 60) {
            errores.push({ mensaje: 'El correo no puede tener más de 60 caracteres' });
        }
    }
    
    if(mensaje.trim() === '') {
        errores.push({ mensaje: 'El mensaje es obligatorio' });
    }


  // Si hay errores, mostrar la vista con errores
     if(errores.length > 0 ){
        //Consultar testimoniales existentes
         const testimoniales = await Testimonial.findAll();
 
         // muestra la vista con errores
         res.render('testimoniales', {
             errores,
             nombre, 
             correo, 
             mensaje,
             testimoniales,
             pagina: 'Testimoniales'
         });
     } else {
         // almacenalo en la BD
 
         try {
             await Testimonial.create({
                 nombre, 
                 correo,
                 mensaje
             });
 
             res.redirect('/testimoniales');
         } catch (error) {
             console.log(error);
         }
     }
 
 };
 export {
     guardarTestimonial
 }