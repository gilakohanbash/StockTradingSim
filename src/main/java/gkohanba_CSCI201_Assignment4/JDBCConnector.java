package gkohanba_CSCI201_Assignment4;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class JDBCConnector {
	
	public static int registerUser(String username, String password, String email) {
		
		  try {
		        Class.forName("com.mysql.cj.jdbc.Driver");
		  } 
		  catch (ClassNotFoundException e) {
		        e.printStackTrace();
		  }

		  Connection conn = null;
		  Statement st = null;
		  ResultSet rs = null;

		  int userID = -1;

		  try {
			  conn = DriverManager.getConnection("jdbc:mysql://localhost/JoesStocks?user=root& password=password");
		      
			  st = conn.createStatement();
		      rs = st.executeQuery("SELECT * FROM Users WHERE username='" + username + "'");
		      
		      if (!rs.next()) {
		    	  st = conn.createStatement();
		    	  rs = st.executeQuery("SELECT * FROM Users WHERE email='" + email + "'");
		    	  
		    	  if (!rs.next()) {
		    		  rs.close();
		    		  st.execute("INSERT INTO Users (username, password, email, balance) VALUES ('" + username + "' , '" + password + "','" + email + "', 50000)");
		    		  rs = st.executeQuery("SELECT LAST_INSERT_ID()");
		    		  rs.next();
		    		  userID = rs.getInt(1);
		    	  }
		    	  else {
		    		  userID = -2;
		    	  }
		      }
		      
		    } catch (SQLException sqle) {
		        System.out.println("SQLException in registerUser: ");
		        sqle.printStackTrace();
		    } finally {
		        try {
		            if (rs != null) {
		                rs.close();
		            }
		            if (st != null) {
		                st.close();
		            }
		            if (conn != null) {
		                conn.close();
		            }
		        } catch (SQLException sqle) {
		            System.out.println("sqle: " + sqle.getMessage());
		        }
		    }
		    return userID;
	}

	public static User authenticateUser(String username, String password) {
		
		  try {
		        Class.forName("com.mysql.cj.jdbc.Driver");
		  } 
		  catch (ClassNotFoundException e) {
		        e.printStackTrace();
		  }
		  
		  Connection conn = null;
		  PreparedStatement pstmt = null;
		  ResultSet rs = null;
		  
		  try {
			  conn = DriverManager.getConnection("jdbc:mysql://localhost/JoesStocks?user=root& password=password");
			  
			  String sql = "SELECT email , balance FROM Users WHERE username = ? AND password = ?";
			  
	          pstmt = conn.prepareStatement(sql);
	          pstmt.setString(1, username);
	          pstmt.setString(2, password);
	            
	          rs = pstmt.executeQuery();
	            
	           if (rs.next()) {

	            	String email = rs.getString("email");
	                double balance = rs.getDouble("balance");
	                return new User(username, password, email, balance);
	                
	            }
		    } catch (SQLException sqle) {
		        System.out.println("SQLException in registerUser: ");
		        sqle.printStackTrace();
		    } finally {
		        try {
		            if (rs != null) {
		                rs.close();
		            }
		            if (pstmt != null) {
		            	pstmt.close();
		            }
		            if (conn != null) {
		                conn.close();
		            }
		        } catch (SQLException sqle) {
		            System.out.println("sqle: " + sqle.getMessage());
		        }
		    }
		  
		  return null;
		
		
	}
	
	
	public static boolean executeTrade(User user, Trade trade) {
		
		  try {
		        Class.forName("com.mysql.cj.jdbc.Driver");
		  } 
		  catch (ClassNotFoundException e) {
		        e.printStackTrace();
		  }
		
        Connection conn = null;
        PreparedStatement pstmt = null;
        ResultSet rs = null;
        System.out.println("username" + user.getName());

        try {
        	conn = DriverManager.getConnection("jdbc:mysql://localhost/JoesStocks?user=root& password=password");
            

            // Begin transaction
            conn.setAutoCommit(false);

            // Retrieve the user's current balance
        	
        	System.out.println("JDBC getting balance");
        	
            String balanceQuery = "SELECT user_id, balance FROM Users WHERE username = ?";
            pstmt = conn.prepareStatement(balanceQuery);
            
            //System.out.println("username" + user.getName());
            pstmt.setString(1, user.getName());
            rs = pstmt.executeQuery();
            
            System.out.println("got balance");
            

            
            if (rs.next()) {
                int userId = rs.getInt("user_id");
                double balance = rs.getDouble("balance");

                double cost = trade.getNum() * trade.getPrice();
                boolean isBuy = trade.getIsBuy();

                if (isBuy) {
                    // Check if the user has enough balance to buy
                    if (balance < cost) {
                        conn.rollback();
                        return false; // Not enough balance
                    }
                    balance -= cost;
                } else {
                	balance += cost;
                }

                
                // Update the user's balance
                String updateBalanceQuery = "UPDATE Users SET balance = ? WHERE user_id = ?";
                pstmt = conn.prepareStatement(updateBalanceQuery);
                pstmt.setDouble(1, balance);
                pstmt.setInt(2, userId);
                pstmt.executeUpdate();
                System.out.println("JDBC updated balance");
                
                
                if (isBuy ) {
                	
                    // Insert a new trade record into the Portfolio table
                    String insertTradeQuery = "INSERT INTO Portfolio (user_id, ticker, numStock, price) VALUES (?, ?, ?, ?)";
                    pstmt = conn.prepareStatement(insertTradeQuery);
                    pstmt.setInt(1, userId);
                    pstmt.setString(2, trade.getTicker());
                    pstmt.setInt(3, trade.getNum());
                    pstmt.setDouble(4, trade.getPrice());
                    pstmt.executeUpdate();
                    

                    // Commit the transaction
                    conn.commit();
                    return true; // Trade executed successfully
                	
                }
                else {
                	System.out.println("processing sale");
                	String findNum =  "SELECT numStock, trade_id FROM Portfolio WHERE user_id = ? AND ticker = ?";
                	pstmt = conn.prepareStatement(findNum);
                    pstmt.setInt(1, userId);
                    pstmt.setString(2, trade.getTicker());
                    //pstmt.executeUpdate();
                    rs = pstmt.executeQuery();
                    
                    if (rs.next()) {
                        int tempStock = rs.getInt("numStock");
                        int tradeId = rs.getInt("trade_id");
                        String temp2 = String.valueOf(tempStock);
                        
                        if (tempStock > trade.getNum()) {
                        	int newStock = tempStock - trade.getNum();
                            String updateNumStockQuery = "UPDATE Portfolio SET numStock = ? WHERE trade_id = ?";
                            pstmt = conn.prepareStatement(updateNumStockQuery);
                            pstmt.setDouble(1, newStock);
                            pstmt.setInt(2, tradeId);
                            pstmt.executeUpdate();

                            conn.commit();
                            return true; // Trade executed successfully
                       }
                        else {
                        	// Case #2: Delete the row because all stocks are being sold
                        	String deleteSql = "DELETE FROM Portfolio WHERE trade_id = ?";
                        	pstmt = conn.prepareStatement(deleteSql);
                        	pstmt.setInt(1, tradeId);
                        	pstmt.executeUpdate();
                                 
                            conn.commit();
                            return true; // Trade executed successfully
                        } 
                    }
                    
                }
            
            }
        } catch (SQLException sqle) {
            System.out.println("SQLException in executeTrade: ");
            sqle.printStackTrace();
            try {
                if (conn != null) {
                    conn.rollback(); // Rollback in case of error
                }
            } catch (SQLException e) {
                e.printStackTrace();
            }
        } finally {
            try {
                if (rs != null) {
                    rs.close();
                }
                if (pstmt != null) {
                    pstmt.close();
                }
                if (conn != null) {
                    conn.close();
                }
            } catch (SQLException sqle) {
                sqle.printStackTrace();
            }
        }
        return false;
    }
	
	
	public static List<Trade> getUserPortfolio(String username) {
		
	    Connection conn = null;
	    PreparedStatement pstmt = null;
	    ResultSet rs = null;
	    List<Trade> trades = new ArrayList<>();

	    try {
	        conn = DriverManager.getConnection("jdbc:mysql://localhost/JoesStocks?user=root&password=password");
	        // Updated SQL query to sum the number of stocks and get the average price per ticker
	        String sql = "SELECT ticker, SUM(numStock) AS totalQuantity, AVG(price) AS avgPrice " +
	                     "FROM Portfolio p JOIN Users u ON p.user_id = u.user_id " +
	                     "WHERE u.username = ? GROUP BY ticker";
	        pstmt = conn.prepareStatement(sql);
	        pstmt.setString(1, username);
	        rs = pstmt.executeQuery();

	        while (rs.next()) {
	            String ticker = rs.getString("ticker");
	            int numStock = rs.getInt("totalQuantity");
	            double avgPrice = rs.getDouble("avgPrice");
	            trades.add(new Trade(ticker, numStock, avgPrice)); // Trade constructor might need to be updated accordingly
	        }
	    } catch (SQLException e) {
	        e.printStackTrace();
	    } finally {
	        try {
	            if (rs != null) rs.close();
	            if (pstmt != null) pstmt.close();
	            if (conn != null) conn.close();
	        } catch (SQLException e) {
	            e.printStackTrace();
	        }
	    }

	    return trades;
	
	
	
	}

}
