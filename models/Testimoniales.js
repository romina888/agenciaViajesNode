import Sequeliza from 'sequelize';
import db from '../config/db.js';

export const Testimonial = db.define('testimoniales', {
    nombre: {
        type: Sequeliza.STRING
    },
    correo: {  
        type: Sequeliza.STRING(60),
        allowNull: false,
        validate: {
            isEmail: {
                msg: 'Debe ser un correo válido'
            },
            notEmpty: {
                msg: 'El correo no puede estar vacío'
            }
        }
    },
    mensaje: {
        type: Sequeliza.STRING
    }
});

    