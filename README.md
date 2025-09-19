# 📦 Sales Products Manager

A simple **JavaScript project** to manage products, calculate total quantity, and sales revenue.  
It allows you to display products, add new ones using a popup form, and update totals dynamically.  

🔗 **Live Demo:** [View Project Here](https://andevamshi.in/projects/products-sales/)

---

## 🚀 Features
- Display list of products with **name, quantity, and price**
- **Calculate total quantity** of all products
- **Calculate total sales revenue**
- Add new products via a popup form
- Auto-updates totals after adding a product
- Clean and responsive UI logic

---

## 🛠️ Tech Stack
- **HTML** – structure  
- **CSS** – styling (basic)  
- **JavaScript (ES6)** – DOM manipulation & logic  

---

## 📂 Project Structure
├── index.html # Main HTML file
├── style.css # Styles
├── script.js # JavaScript functionality
└── README.md # Documentation

yaml
Copy code

---

## 🔑 How It Works
1. The `salesProducts` array holds all product details (name, quantity, price).  
2. Products are displayed in `.products-list`.  
3. Totals (`.quantity` and `.sales`) are calculated using `Array.reduce()`.  
4. The **Add Product** button shows a popup form.  
5. On form submission:
   - New product is added to `salesProducts`
   - Products list and totals refresh instantly
   - Popup closes & form resets

---

## 📸 Example

### Products
Samsung 23 Ultra - Quantity: 2 - Price: Rs.85000
Samsung 24 Ultra - Quantity: 1 - Price: Rs.105000
iPhone 16 Pro Max - Quantity: 3 - Price: Rs.125000

shell
Copy code

### Totals
Total Quantity: 6
Total Sales: Rs. 645000

yaml
Copy code

---

## ⚡ Future Improvements
- Add **delete product** option  
- Add **edit product** functionality  
- Persist data using **LocalStorage** or **Database**  
- Improve UI with better styling  

---

## ▶️ How to Run
1. Clone/download the project  
2. Open `index.html` in a browser  
3. Click **Add Product** to add new items  

---

👨‍💻 Developed by Vamshi  
🔗 **Live Demo:** [https://andevamshi.in/projects/products-sales/](https://andevamshi.in/projects/products-s