# 🌽 Node Farm

Node Farm is a simple product management web application built using **Node.js, Express.js, EJS, HTML, and CSS**.

## Features

* Display products dynamically from JSON data
* Product listing page
* Individual product detail page
* Dynamic product information using EJS
* Add new products using a query-based form
* Store product data in a JSON file
* Navigation between product list and product details
* Responsive and styled product interface

## Technologies Used

* Node.js
* Express.js
* EJS
* HTML5
* CSS3
* JSON
* File System (`fs`)

## Project Structure

```text
Node-Farm/
│
├── dev-data/
│   └── data.json
│
├── views/
│   ├── overview.ejs
│   └── product.ejs
│
├── app.js
├── package.json
└── README.md
```

## How to Run

Install the required dependencies:

```bash
npm install
```

Start the application:

```bash
node app.js
```

Then open:

```text
http://localhost:3000
```

## Project Purpose

This project demonstrates the basics of **Express.js routing, EJS templating, dynamic data rendering, URL parameters, and JSON file-based data management**.
