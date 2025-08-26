package gkohanba_CSCI201_Assignment4;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.mysql.cj.xdevapi.Statement;



/**
 * Servlet implementation class PortfolioServlet
 */
@WebServlet("/PortfolioServlet")
public class PortfolioServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public PortfolioServlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		//response.getWriter().append("Served at: ").append(request.getContextPath());
	
	
	
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		response.setContentType("application/json");
	    response.setCharacterEncoding("UTF-8");
	    PrintWriter out = response.getWriter();
	    
	    StringBuilder buffer = new StringBuilder();
	    String line;
	    while ((line = request.getReader().readLine()) != null) {
	        buffer.append(line);
	    }
	    String data = buffer.toString();
	    Gson gson = new Gson();
	    User loggedInUser = gson.fromJson(data, User.class);
	    String username = loggedInUser.getName();
	    String password = loggedInUser.getPass();
	    
	    
	    System.out.println("IN portfolioServlet " + username);
        

	   /* if (loggedInUser == null) {
	        JsonObject jsonResponse = new JsonObject();
	        jsonResponse.addProperty("success", false);
	        jsonResponse.addProperty("message", "User not logged in");
	        out.print(jsonResponse.toString());
	        out.flush();
	        return;
	    }*/

	    Connection conn = null;
	    PreparedStatement pstmt = null;
	    ResultSet rs = null;

	    try {
	        conn = DriverManager.getConnection("jdbc:mysql://localhost/JoesStocks?user=root&password=password");
	        
	        // Retrieve user's trades
	        List<Trade> trades = JDBCConnector.getUserPortfolio(loggedInUser.getName());
	        JsonArray tradesJson = new JsonArray();

	        for (Trade trade : trades) {
	            JsonObject tradeJson = new JsonObject();
	            tradeJson.addProperty("ticker", trade.getTicker());
	            tradeJson.addProperty("numStock", trade.getNum());
	            tradeJson.addProperty("price", trade.getPrice());
	            tradesJson.add(tradeJson);
	        }

	        // Retrieve the user's current balance
	        String balanceQuery = "SELECT balance FROM Users WHERE username = ?";
	        pstmt = conn.prepareStatement(balanceQuery);
	        pstmt.setString(1, loggedInUser.getName());
	        rs = pstmt.executeQuery();
	        double balance = 0;
	        if (rs.next()) {
	            balance = rs.getDouble("balance");
	        }
	        rs.close();
	        pstmt.close();

	        // Compute the total value of the user's stock portfolio
	        double totalStockValue = 0;
	        for (Trade trade : trades) {
	            totalStockValue += trade.getNum() * trade.getPrice();
	        }

	        double totalValue = balance + totalStockValue;

	        // Create JSON response with trades, balance and total account value
	        JsonObject jsonResponse = new JsonObject();
	        jsonResponse.addProperty("success", true);
	        jsonResponse.add("trades", tradesJson);
	        jsonResponse.addProperty("cashBalance", balance);
	        jsonResponse.addProperty("totalValue", totalValue);

	        out.print(gson.toJson(jsonResponse));
	    } catch (SQLException sqle) {
	        sqle.printStackTrace();
	        JsonObject jsonResponse = new JsonObject();
	        jsonResponse.addProperty("success", false);
	        jsonResponse.addProperty("message", "Error fetching portfolio data");
	        out.print(gson.toJson(jsonResponse));
	    } finally {
	        try { if (rs != null) rs.close(); } catch (SQLException e) { e.printStackTrace(); }
	        try { if (pstmt != null) pstmt.close(); } catch (SQLException e) { e.printStackTrace(); }
	        try { if (conn != null) conn.close(); } catch (SQLException e) { e.printStackTrace(); }
	    }
	    out.flush();
	}
}
