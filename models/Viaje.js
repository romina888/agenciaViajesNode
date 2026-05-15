import Sequeliza from 'sequelize';
import db from '../config/db.js';

export const Viaje = db.define('viajes', {
    titulo: {
        type: Sequeliza.STRING
    },
    precio: {  
        type: Sequeliza.STRING
    },
    fecha_ida: {
        type: Sequeliza.DATE
    },
    fecha_vuelta: {
        type: Sequeliza.DATE
    },
    imagen: {
        type: Sequeliza.STRING
    },
    descripcion: {
        type: Sequeliza.STRING
    },
    disponibles: {
        type: Sequeliza.STRING
    },
    slug: {
        type: Sequeliza.STRING
    }
});

    