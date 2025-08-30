class Product {
  static productCount = 0; 
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
    Product.productCount++; 
  }

  totalPrice() {
    return this.price;
  }
}

class CareProduct extends Product {
  constructor(id, name, price, daydate) {
    super(id, name, price);
    this.daydate = daydate;
  }

  totalPrice() {
    let skidka = 0;

    
    if (this.daydate === 5) skidka = 0.1;
    else if (this.daydate === 4) skidka = 0.2;
    else if (this.daydate === 3) skidka = 0.3;
    else if (this.daydate === 2) skidka = 0.4;
    else if (this.daydate === 1) skidka = 0.5;

    return this.price * (1 - skidka);
  }
}


let p1 = new Product(1, "Telefon", 200);
let p2 = new CareProduct(2, "Noutbuk", 1000, 4); 
let p3 = new CareProduct(3, "Planshet", 500, 1); 

console.log(p1.totalPrice()); 
console.log(p2.totalPrice()); 
console.log(p3.totalPrice()); 
console.log("Mahsulotlar soni:", Product.productCount); 
