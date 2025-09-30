import React, { useState, useEffect } from 'react';
import orderService from '../../services/requests'; 
import { calculateTotal, handleAddToCartLogic } from '../../utils/cartUtils'; 
import OrderKanban from '../OrderKanban'; 

const OrderView = () => {
    const [products, setProducts] = useState([]); 
    const [orders, setOrders] = useState([]);     
    const [cartItems, setCartItems] = useState([]); 
    const [deliveryInfo, setDeliveryInfo] = useState({
        adress_delivery: 'Rua Principal, 123 - Aldeota',
        date_delivery: new Date().toISOString().split('T')[0],
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [viewMode, setViewMode] = useState('create');     

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const ordersData = await orderService.getAllOrders();
            setOrders(ordersData);
            setMessage('Lista de pedidos atualizada com sucesso.');
            setIsError(false);
        } catch (error) {
            console.error("Erro ao buscar pedidos:", error);
            setMessage('Falha ao recarregar pedidos da API.');
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };
    
    const calculateCartTotal = () => {
        return calculateTotal(cartItems, products);
    };

    const handleAddToCart = (productId) => {
        setCartItems(prevItems => {
            return handleAddToCartLogic(prevItems, productId);
        });
    };

    // FUNÇÃO: Deleta o pedido (Apenas se Pendente, status 1)
    const handleDeleteOrder = async (orderId) => {
        if (!window.confirm(`Tem certeza que deseja excluir o pedido #${orderId}? Esta ação não pode ser desfeita.`)) {
            return;
        }

        setLoading(true);
        try {
            await orderService.deleteOrder(orderId);
            setMessage(`Pedido #${orderId} excluído com sucesso.`);
            await fetchOrders(); 
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Erro ao tentar excluir o pedido. Verifique se ele está pendente.';
            setMessage(`Falha na exclusão: ${errorMessage}`);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const productsData = await orderService.getProducts();
                setProducts(productsData);
            } catch (error) {
                console.error("Erro ao carregar produtos:", error);
                setMessage('Erro ao carregar catálogo de produtos.');
                setIsError(true);
            }
            await fetchOrders(); 
        };
        loadInitialData();
    }, []);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setIsError(false);

        if (cartItems.length === 0) {
            setMessage('O carrinho está vazio.');
            setIsError(true);
            setLoading(false);
            return;
        }

        const firstItem = cartItems[0];
        const totalValue = calculateCartTotal(); 
        const productDetail = products.find(p => p.id === firstItem.id_produto);

        if (!productDetail) {
             setMessage('Erro: Produto inválido no carrinho.');
             setIsError(true);
             setLoading(false);
             return;
        }

        const orderData = {
            product: productDetail.id.toString(), 
            count: firstItem.quantidade.toString(),
            total: totalValue?.toFixed(2),
            adress_delivery: deliveryInfo.adress_delivery,
            date_delivery: deliveryInfo.date_delivery,
        };
        
        try {
            const response = await orderService.createOrder(orderData); 
            setMessage(`Sucesso! Pedido ${response.orderId || ''} criado. Recarregue a lista para acompanhar.`);
            setCartItems([]);
            
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Erro de conexão com a API.';
            setMessage(`Falha: ${errorMessage}`);
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };


    
    const renderOrderCreationForm = () => (
        <div className="card form-container">
            <h3 className="card-title">Novo Pedido</h3>
            
            {/* Lógica de Criação */}
            <div className="section-box catalog-section">
                <h4 className="section-subtitle">Catálogo de Produtos (API)</h4>
                {products.length === 0 && <p>Carregando produtos...</p>}
                <div className="product-grid">
                    {products.map(p => (
                        <div key={p.id} className="product-item">
                            <span>{p.nome_produto || p.nome} (R$ {(p.preco || p.valor)?.toFixed(2)} - {p.abreviacao || 'und'})</span>
                            <button 
                                type="button" 
                                onClick={() => handleAddToCart(p.id)}
                                className="add-button"
                            >
                                Adicionar
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="section-box cart-section">
                <h3 className="section-title">
                    Carrinho <span className="cart-total">Total: R$ {calculateCartTotal()?.toFixed(2)}</span>
                </h3>
                {cartItems.length > 0 ? (
                    <p className="cart-summary">Total de itens: {cartItems.length}</p>
                ) : (
                    <p className="empty-cart">Carrinho vazio.</p>
                )}
            </div>
            
            <form onSubmit={handleSubmit}>
                <h3 className="section-title">Dados de Entrega</h3>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Endereço de Entrega"
                        className="form-input"
                        value={deliveryInfo.adress_delivery}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, adress_delivery: e.target.value })}
                        required
                    />
                    <input
                        type="date"
                        className="form-input"
                        value={deliveryInfo.date_delivery}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, date_delivery: e.target.value })}
                        required
                    />
                </div>
                
                <div className="form-actions-edit">
                    <button 
                        type="submit" 
                        disabled={loading || cartItems.length === 0} 
                        className={`submit-button ${loading || cartItems.length === 0 ? 'disabled' : ''}`}
                    >
                        {loading ? 'Enviando Pedido...' : 'Finalizar Pedido'}
                    </button>
                </div>
            </form>
        </div>
    );

    const renderOrderList = () => (
        <div className="card list-container">
            <h3 className="card-title">Acompanhamento de Pedidos ({orders.length})</h3>
            
            <button 
                onClick={fetchOrders} 
                disabled={loading}
                className={`reload-button ${loading ? 'disabled' : ''}`}
            >
                {loading ? 'Buscando...' : 'Recarregar Pedidos'}
            </button>
            
            {orders.length === 0 ? (
                <p>Nenhum pedido encontrado. Clique em "Recarregar Pedidos" para buscar.</p>
            ) : (
                <OrderKanban 
                    orders={orders}
                    onDelete={handleDeleteOrder}
                    productCatalog={products}
                />
            )}
            
        </div>
    );


    return (
        <div className="main-panel">
            <h2 className="main-title">Painel do Consumidor</h2>

            <div className="view-toggle">
                <button 
                    onClick={() => setViewMode('create')}
                    className={`toggle-button ${viewMode === 'create' ? 'active' : ''}`}
                >
                    Criar Pedido
                </button>
                <button 
                    onClick={() => setViewMode('list')}
                    className={`toggle-button ${viewMode === 'list' ? 'active' : ''}`}
                >
                    Acompanhar Pedidos
                </button>
            </div>
            
            {message && (
                <div className={`status-message ${isError ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}
            
            {viewMode === 'create' ? renderOrderCreationForm() : renderOrderList()}
        </div>
    );
};

export default OrderView;