//CASOS DE USO DOS ITENS

// -> criar item com subtotal certo
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    // Usa this.quantity (e não a variável quantity) para o subtotal
    // acompanhar a quantidade atual depois de removeItem
    subtotal() {
      return this.price * this.quantity;
    },
  };
}

export default createItem;