db.products.insertMany([
   {
      "_id": "P1001",
      "name": "Wireless Mouse",
      "category": "Electronics",
      "price": 799,
      "stock_quantity": 50
   },
   {
      "_id": "P1002",
      "name": "Mechanical Keyboard",
      "category": "Electronics",
      "price": 2499,
      "stock_quantity": 20
   },
   {
      "_id": "P1003",
      "name": "Gaming Headset",
      "category": "Electronics",
      "price": 1999,
      "stock_quantity": 15
   },
   {
      "_id": "P1004",
      "name": "USB-C Cable",
      "category": "Accessories",
      "price": 299,
      "stock_quantity": 100
   },
   {
      "_id": "P1005",
      "name": "Laptop Stand",
      "category": "Accessories",
      "price": 999,
      "stock_quantity": 30
   },
   {
      "_id": "P1020",
      "name": "Office Desk",
      "category": "Furniture",
      "price": 8999,
      "stock_quantity": 5
   }
])
db.products.find({}) 

db.products.find({ category: "Electronics" })

db.products.find().sort({ price: -1 })

