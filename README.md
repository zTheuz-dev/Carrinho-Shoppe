# 🛒 Carrinho de Compras (Shopee)

Simulação de carrinho de compras no terminal, feita com **JavaScript e Node.js** usando módulos ES (`import`/`export`).

> Projeto feito durante a formação Node.js da [DIO](https://www.dio.me).

## O que o carrinho faz

- Adicionar um item
- Diminuir a quantidade de um item (remove o item quando chega a zero)
- Excluir um item pelo nome
- Mostrar os itens com subtotal
- Calcular o total

## O que pratiquei

- Separar o código em módulos (`services/cart.js` e `services/item.js`)
- Métodos de array: `push`, `findIndex`, `splice`, `reduce` e `forEach`
- Métodos em objetos e o uso de `this`

## Como rodar

Pré-requisito: Node.js instalado.

```bash
npm start
```

Saída:

```
Shopee cart list:
1. hotwheels ferrari - R$ 20.99 | 1x | Subtotal = R$ 20.99
2. hotwheels lamborghini - R$ 39.99 | 2x | Subtotal = R$ 79.98

🎁Total: R$ 100.97
```
