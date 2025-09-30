import React from 'react';

// Mapeamento dos status (usando o mesmo padrão do Produtor)
const STATUS_MAP = {
    1: { label: 'PENDENTE', color: '#ffc107', action: 'Permitido' },
    2: { label: 'EM ANDAMENTO', color: '#17a2b8', action: 'Bloqueado' },
    3: { label: 'FINALIZADO', color: '#28a745', action: 'Bloqueado' },
    4: { label: 'RECUSADO', color: '#dc3545', action: 'Bloqueado' }
};

const OrderCard = ({ order, onDelete, productCatalog }) => { 
    const statusInfo = STATUS_MAP[order.status] || STATUS_MAP[1];
    const isDeletable = order.status === 1; // Apenas se Pendente

    const productDetail = productCatalog.find(p => p.id === parseInt(order.product));
    const productName = productDetail ? (productDetail.nome || productDetail.nome_produto) : 'Produto Desconhecido';
    
    return (
        <div className="order-item-card">
            <p className="card-header">Pedido #{order.id}</p>
            <p>Produto: <strong>{productName}</strong></p>
            <p>Quantidade: {order.count}</p>
            <p>Total: R$ {parseFloat(order.valor).toFixed(2)}</p>
            <p className="card-delivery-info">Entrega: {order.local_entrega}</p>
            
            <p className="card-status-label" style={{ backgroundColor: statusInfo.color }}>
                {statusInfo.label}
            </p>

            <div className="card-actions">
                {isDeletable && (
                    // Botão Excluir
                    <button 
                        onClick={() => onDelete(order.id)}
                        className="action-button-delete full-width-action"
                    >
                        Excluir
                    </button>
                )}
            </div>
        </div>
    );
};

export default OrderCard;