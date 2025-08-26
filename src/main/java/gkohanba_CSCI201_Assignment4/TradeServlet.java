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
import java.sql.SQLException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.mysql.cj.xdevapi.Statement;


/**
 * Servlet implementation class TradeServlet
 */
@WebServlet("/TradeServlet")
public class TradeServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public TradeServlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		response.getWriter().append("Served at: ").append(request.getContextPath());
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
		PrintWriter pw = response.getWriter();
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        Gson gson = new Gson();
        
        TradeUser tradeUser = gson.fromJson(request.getReader(), TradeUser.class);
        Trade trade = tradeUser.getTrade();
        User user = tradeUser.getUser();
        
        
        System.out.println("IN TRADE for user: " + user.getName());
        


        JsonObject jsonResponse = new JsonObject();
        if (user == null) {
            jsonResponse.addProperty("success", false);
            jsonResponse.addProperty("message", "User not logged in");
        } else {
            // Perform trade operation, assuming `executeTrade` expects a user and a trade

        	String BorS;
        	if (trade.getIsBuy() == true)  {
        		BorS = "Bought";
        	}
        	else {
        		BorS = "Sold";
        	}
        	
        	double cost = Math.abs(trade.getNum()*trade.getPrice());
        	
        	boolean tradeExecuted = JDBCConnector.executeTrade(user, trade);
            if (tradeExecuted) {
                jsonResponse.addProperty("success", true);
                jsonResponse.addProperty("message", BorS + " " + trade.getNum() + " shares of " + trade.getTicker() + " for $" + String.format("%.2f", cost));
                //jsonResponse.addProperty("message", "Trade executed successfully");
            } else {
                jsonResponse.addProperty("success", false);
                jsonResponse.addProperty("message", "Trade execution failed");
            }
        }

        pw.print(gson.toJson(jsonResponse));
        pw.flush();
        

		
	}

}
