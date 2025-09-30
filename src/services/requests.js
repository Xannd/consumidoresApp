import { api } from "./api";

/**
 * Busca a lista de produtos (o catálogo) da API via GET /products.
 */
export const getProducts = async () => {
    try {
        const response = await api.get('/products');
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Envia um novo pedido (POST /orders) para a API.
 */
export const createOrder = async (orderData) => {
    try {
        // A rota correta é /orders (POST)
        console.log('adsa ',orderData)
        const response = await api.post('/orders', orderData);
        return response.data; 
    } catch (error) {
        throw error;
    }
};

/**
 * Consulta todos os pedidos (GET /orders).
 */
export const getAllOrders = async () => {
    try {
        const response = await api.get('/orders');
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Atualiza o status de um pedido específico (PATCH /orders/:id/status).
 */
export const updateOrderStatus = async (orderId, newStatus) => {
    try {
        const response = await api.patch(`/orders/${orderId}`, { status: newStatus });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Deleta um pedido específico (DELETE /orders/:id).
 */
export const deleteOrder = async (orderId) => {
    try {
        const response = await api.delete(`/orders/${orderId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};


export default {
    createOrder,
    getAllOrders,
    updateOrderStatus,
    getProducts,
    updateOrderStatus,
    deleteOrder
};