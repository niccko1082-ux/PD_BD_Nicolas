import * as service from "../services/suppliers.service.js";
import { saveLog } from "../config/mongo.js";

export const getAll = async (req, res) => {
    try {
        const data = await service.getAllSuppliers();
        await saveLog('GET_ALL_SUPPLIERS', { count: data.length });
        res.status(200).json(data);
    } catch (error) {
        await saveLog('GET_ALL_SUPPLIERS_ERROR', { error: error.message }, true);
        res.status(500).json({ error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const data = await service.getSupplierById(req.params.id);
        if (!data) {
            await saveLog('GET_BY_ID_NOT_FOUND', { id: req.params.id });
            return res.status(404).json({ error: 'Not found' });
        }
        await saveLog('GET_BY_ID_SUCCESS', { id: req.params.id });
        res.status(200).json(data);
    } catch (error) {
        await saveLog('GET_BY_ID_ERROR', { id: req.params.id, error: error.message }, true);
        res.status(500).json({ error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const data = await service.createSupplier(req.body);
        await saveLog('CREATE_SUPPLIER_SUCCESS', { body: req.body, newId: data.id });
        res.status(201).json(data);
    } catch (error) {
        await saveLog('CREATE_SUPPLIER_ERROR', { body: req.body, error: error.message }, true);
        res.status(500).json({ error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const data = await service.updateSupplier(req.params.id, req.body);
        if (!data) {
            await saveLog('UPDATE_SUPPLIER_NOT_FOUND', { id: req.params.id });
            return res.status(404).json({ error: 'Not found' });
        }
        await saveLog('UPDATE_SUPPLIER_SUCCESS', { id: req.params.id, body: req.body });
        res.status(200).json(data);
    } catch (error) {
        await saveLog('UPDATE_SUPPLIER_ERROR', { id: req.params.id, error: error.message }, true);
        res.status(500).json({ error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const data = await service.deleteSupplier(req.params.id);
        if (!data) {
            await saveLog('DELETE_SUPPLIER_NOT_FOUND', { id: req.params.id });
            return res.status(404).json({ error: 'Not found' });
        }
        await saveLog('DELETE_SUPPLIER_SUCCESS', { id: req.params.id });
        res.status(200).json({ message: 'Deleted successfully' });
    } catch (error) {
        await saveLog('DELETE_SUPPLIER_ERROR', { id: req.params.id, error: error.message }, true);
        res.status(500).json({ error: error.message });
    }
};
