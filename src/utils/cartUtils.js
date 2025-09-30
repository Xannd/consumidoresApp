/**
 * Função para calcular o total de um carrinho.
 */
export const calculateTotal = (cartItems, products) => {
    return cartItems.reduce((acc, item) => {
        const productDetail = products.find(p => p.id === item.id_produto);
        
        const price = productDetail?.preco || productDetail?.valor || 0; 

        return acc + (price * item.quantidade);
    }, 0);
};

/**
 * Função que retorna o NOVO array de carrinho após adicionar/incrementar um produto.
 */
export const handleAddToCartLogic = (prevCartItems, productId) => {
    const itemIndex = prevCartItems.findIndex(item => item.id_produto === productId);

    if (itemIndex > -1) {
        // Se já existe, cria um novo array com a quantidade incrementada
        return prevCartItems.map((item, index) => 
            index === itemIndex 
                ? { ...item, quantidade: item.quantidade + 1 } 
                : item
        );
    } else {
        // Se não existe, adiciona um novo item com quantidade 1
        return [
            ...prevCartItems,
            { id_produto: productId, quantidade: 1 }
        ];
    }
};

/**
 * Função que retorna o NOVO array de carrinho após mudar a quantidade.
 */
export const handleQuantityChangeLogic = (prevCartItems, productId, change) => {
     const itemIndex = prevCartItems.findIndex(item => item.id_produto === productId);
            if (itemIndex > -1) {
                const newItems = [...prevCartItems];
                const newQuantity = newItems[itemIndex].quantidade + change;
                
                if (newQuantity <= 0) {
                    return newItems.filter(item => item.id_produto !== productId);
                }
                newItems[itemIndex].quantidade = newQuantity;
                return newItems;
            }
            return prevCartItems;
}