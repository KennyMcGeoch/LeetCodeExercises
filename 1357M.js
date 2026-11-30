/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 * Runtime 9ms Beats 90.00%
 * Memory 71.40MB Beats 10.00%
 */
var Cashier = function(n, discount, products, prices) {
    num = n
    count = 0
    disc = 1 - (discount/100)
    prods = {}
    for (let i=0; i<products.length; i++){
        prods[products[i]] = prices[i]
    }

};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    count++
    count %= num
    let total = 0

    for (let i=0; i<product.length; i++){
        total += (prods[product[i]] * amount[i])
    }

    if (count === 0) total *= disc
    return total
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */