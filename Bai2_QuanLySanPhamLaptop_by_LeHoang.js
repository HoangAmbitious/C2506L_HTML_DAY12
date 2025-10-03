let products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];

// Hàm lấy sản phẩm theo id
function getProductById(id) {
  return products.find(product => product.id === id);
}

// Hàm tính tổng giá tất cả sản phẩm
function getTotalPrice() {
  return products.reduce((total, product) => total + product.price, 0);
}

// Thêm sản phẩm mới
products.push({ id: 4, name: "Headphone", price: 200 });

// In danh sách tên sản phẩm có giá > 700
let expensiveProducts = products
  .filter(product => product.price > 700)
  .map(product => product.name);

// Xuất ra màn hình
let output = document.getElementById("output");
output.textContent = 
  "Sản phẩm có id = 2: " + JSON.stringify(getProductById(2)) + "\n" +
  "Tổng giá các sản phẩm: " + getTotalPrice() + "\n" +
  "Danh sách sản phẩm giá > 700: " + expensiveProducts.join(", ");
