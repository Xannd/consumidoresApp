import React from 'react';
import OrderCard from '../OrderCard';

const COLUMNS_MAP = {
    1: '1. Pendentes',
    2: '2. Em Andamento',
    3: '3. Finalizados',
    4: '4. Recusados',
};

const OrderKanban = ({ orders, onDelete, productCatalog }) => { 
    
    const organizedOrders = orders.reduce((acc, order) => {
        const statusKey = order.status;
        if (!acc[statusKey]) {
            acc[statusKey] = [];
        }
        acc[statusKey].push(order);
        return acc;
    }, {});

    const renderColumn = (statusId, ordersInColumn) => (
        <div key={statusId} className="kanban-column">
            <h3 className="column-title">{COLUMNS_MAP[statusId]} ({ordersInColumn.length})</h3>
            <div className="column-content">
                {ordersInColumn.length === 0 ? (
                    <p className="empty-message">Nenhum pedido nesta etapa.</p>
                ) : (
                    ordersInColumn.map(order => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            onDelete={onDelete}
                            productCatalog={productCatalog}
                            // Não passamos props de edição
                        />
                    ))
                )}
            </div>
        </div>
    );

    const columnKeys = Object.keys(COLUMNS_MAP).map(Number);

    return (
        <div className="kanban-container-consumer">
            {columnKeys.map(key => renderColumn(key, organizedOrders[key] || []))}
        </div>
    );
};

export default OrderKanban;