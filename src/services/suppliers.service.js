import { pool } from '../config/postgres.js'; 

export const getAllSuppliers = async () => {
    const result = await pool.query('select * from nicolas.supplier'); 
    return result.rows;
};

export const getSupplierById = async (id) => {
    const result = await pool.query('select * from nicolas.supplier where id = $1', [id]);
    return result.rows[0];
};

export const createSupplier = async (data) => {
    const { name, contact_info } = data;
    const result = await pool.query(
        'insert into nicolas.supplier (name, contact_info) VALUES ($1, $2) returning *',
        [name, contact_info]
    );
    return result.rows[0];
};

export const updateSupplier = async (id, data) => {
    const { name, contact_info } = data;
    const result = await pool.query(
        'update nicolas.supplier set name = $1, contact_info = $2 where id = $3 returning *',
        [name, contact_info, id]
    );
    return result.rows[0];
};

export const deleteSupplier = async (id) => {
    const result = await pool.query('delete from nicolas.supplier where id = $1 returning *', [id]);
    return result.rows[0];
};
