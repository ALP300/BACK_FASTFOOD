import pg from 'pg';
const { Client } = pg;
import bcrypt from 'bcryptjs';

const config = {
    user: 'db_fastfood_zykc_user',
    password: 'E9Z86l3LueS9xBqwqqk8ZTLxltSpDlbl',
    database: 'db_fastfood_zykc',
    host: 'dpg-d47te3pr0fns73fmetk0-a.oregon-postgres.render.com',
    port: 5432,
    ssl: { rejectUnauthorized: false }
};

export async function conectar() {
    const cliente = new Client(config);
    try {
        await cliente.connect();
        console.log('Conexión exitosa a la base de datos');
        return cliente;
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
        await cliente.end(); // Cerrar conexión en caso de error
        throw error;
    }
}

export async function ConsultarProductos() {
    const cliente = new Client(config);
    try {
        await cliente.connect();
        console.log('Executing query: SELECT * FROM productos');
        const resultado = await cliente.query('SELECT * FROM productos');
        console.log('Productos consultados:', resultado.rows);
        return resultado.rows;
    } catch (error) {
        console.error('Error al consultar productos:', error);
        throw error; 
    } finally {
        await cliente.end();
    }
}