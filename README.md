# Online Shopping App

A full-stack E-commerce application utilizing **Spring Boot** for the backend, **React.js** for the frontend, and **MySQL** for the database. This system supports three distinct user roles: **Admin**, **User (Customer)**, and **Delivery Person**, each with specific functionalities to manage the online shopping process efficiently.

## Features

### 1. Admin Panel
*   **Product Management**: Add, update, and remove products.
*   **Category Management**: Manage product categories.
*   **Order Management**: View all orders and their status.
*   **Delivery Assignment**: Assign orders to delivery personnel for fulfillment.
*   **User Management**: View registered users.

### 2. User (Customer) Module
*   **User Registration & Login**: Secure account creation and authentication.
*   **Browse Products**: View products by category or search for specific items.
*   **Shopping Cart**: Add products to cart and manage cart items.
*   **Checkout & Payment**: Secure checkout process (simulated payment).
*   **Order History**: View past orders and track current order status.

### 3. Delivery Person Module
*   **Delivery Dashboard**: View assigned orders.
*   **Status Updates**: Update order status (e.g., Out for Delivery, Delivered).

## Technology Stack

*   **Backend**: Spring Boot (Java 17), Spring Data JPA, Hibernate
*   **Frontend**: React.js, React Router, Axios
*   **Database**: MySQL
*   **Build Tools**: Maven (Backend), npm (Frontend)

## Prerequisites

Ensure you have the following installed on your local machine:
*   **Java Development Kit (JDK) 17** or higher
*   **Node.js** and **npm**
*   **MySQL Server**

## Setup and Installation

### 1. Database Setup
1.  Open your MySQL Workbench or terminal.
2.  Create a database named `online_shopping`:
    ```sql
    CREATE DATABASE online_shopping;
    ```
    *Note: The tables will be automatically created by Hibernate when the backend application starts.*

### 2. Backend Setup (Spring Boot)
1.  Navigate to the backend directory:
    ```bash
    cd Backend/online-shopping
    ```
2.  Open `src/main/resources/application.properties` and update your MySQL credentials if they differ from the defaults:
    ```properties
    spring.datasource.username=your_username
    spring.datasource.password=your_password
    ```
    *Default configured user is `shop_user` with password `Shop@123`.*
3.  Build and run the application using Maven:
    ```bash
    mvn spring-boot:run
    ```
    The backend server will start on `http://localhost:8000`.

### 3. Frontend Setup (React)
1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd Frontend/online-shopping
    ```
2.  Install the required dependencies:
    ```bash
    npm install
    ```
3.  Start the React application:
    ```bash
    npm start
    ```
    The frontend will launch in your default browser at `http://localhost:3000`.

## API Endpoints (Key Examples)
*   **Product**: `/api/product/`
*   **User**: `/api/user/`
*   **Cart**: `/api/user/cart/`
*   **Order**: `/api/user/order/`

## Screenshots
*(Optional: Add screenshots of the application here)*
