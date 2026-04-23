var orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },
      { name: "Мышь", price: 1500, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол", price: 1000, quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },
      { name: "Монитор", price: 12000, quantity: 1 }
    ]
  }
];

var totalIncome = 0;
var maxOrderPrice = 0;
var topCustomer = "";

for (var i = 0; i < orders.length; i++) {
  var orderSum = 0;
  var currentItems = orders[i].items;

  for (var j = 0; j < currentItems.length; j++) {
    orderSum = orderSum + (currentItems[j].price * currentItems[j].quantity);
  }

  console.log(orderSum);

  totalIncome = totalIncome + orderSum;

  if (orderSum > maxOrderPrice) {
    maxOrderPrice = orderSum;
    topCustomer = orders[i].customer;
  }
}

console.log(totalIncome);
console.log(topCustomer);