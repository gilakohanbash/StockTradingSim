# Web-Based Stock Trading Simulation (CSCI 201)

This project simulates a stock trading platform with a full-stack Java web application using Servlets, JSP, and MySQL. Users can register, log in, retrieve stock quotes, and simulate buy/sell transactions through a browser-based interface. The backend communicates with a relational database to store user data, portfolio info, and trade history.

> Developed by Gila Kohanbash as part of the coursework for *CSCI 201: Principles of Software Development* at the **University of Southern California**.

---
## Demo

Watch a full walkthrough and demonstration of this project at this URL: https://drive.google.com/file/d/1aFri44cklbZcqkWDcfQvD7_yTjWevKkp/view?usp=share_link
---


## Features

- **User Accounts** — Users can register, log in, and view past trades.
- **Stock Transactions** — Buy and sell shares based on current quote values.
- **Quote Retrieval** — Simulates real-time stock quote lookups (via mock data or API).
- **Portfolio Dashboard** — View owned shares, remaining balance, and trade history.
- **MySQL Integration** — All transactions and user data are stored persistently using a custom schema.
- **Full-Stack Architecture** — Built with JSP, Java Servlets, and JDBC on the backend.

---

## How to Run

1. **Database Setup**
   - Create a new MySQL database.
   - Import the provided schema:
     ```sql
     SOURCE create.sql;
     ```

2. **Project Configuration**
   - Import into an IDE like IntelliJ IDEA or Eclipse as a web project.
   - Include external libraries:
     - `mysql-connector-j-8.3.0.jar`
     - `gson-2.8.6.jar`
   - Configure Apache Tomcat (or any Java servlet container).

3. **Build and Deploy**
   - Build and deploy the project to your local server.
   - Open your browser and go to:
     ```
     http://localhost:8080/YourProjectName
     ```

---


