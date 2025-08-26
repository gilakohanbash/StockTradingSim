package gkohanba_CSCI201_Assignment4;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

/**
 * Servlet implementation class LoginServlet
 */
@WebServlet("/LoginServlet")
public class LoginServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public LoginServlet() {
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
		
		//Gson gson = new Gson();
		//User user = gson.fromJson(request.getReader(), User.class);
		//User user = new Gson().fromJson(request.getReader(), User.class);
		
	    StringBuilder buffer = new StringBuilder();
	    String line;
	    while ((line = request.getReader().readLine()) != null) {
	        buffer.append(line);
	    }
	    String data = buffer.toString();
	    // Assuming you're using Gson to parse JSON
	    Gson gson = new Gson();
	    User user = gson.fromJson(data, User.class);
	    String username = user.getName();
	    String password = user.getPass();
	    String email = user.getEmail();
	    Double balance = user.getBalance();
		

        //String username = request.getParameter("username");
        //String password = request.getParameter("password"); // You might want to handle hashing in a real scenario
        //String email = request.getParameter("email");
		//String balance = request.getParameter("balance");
		
		//System.out.println("username: " + username);
		//System.out.println("password: " + password);
		//System.out.println("email: " + email);
		//System.out.println("balance: " + balance);
		
		user = JDBCConnector.authenticateUser(username, password);
		
	    username = user.getName();
	    password = user.getPass();
	    email = user.getEmail();
	    balance = user.getBalance();
		
		System.out.println("username: " + username);
		System.out.println("password: " + password);
		System.out.println("email: " + email);
		System.out.println("balance: " + balance);
		//Gson gson = new Gson();
		
		JsonObject jsonResponse = new JsonObject();

		
        if (user != null) {
            jsonResponse.addProperty("success", true);
            jsonResponse.addProperty("message", "Login successful");
            jsonResponse.addProperty("username", user.getName()); // Ensure your User class has a getName method
            jsonResponse.addProperty("password", user.getPass());
            // Consider adding more user details to the response if needed
           // request.getSession().setAttribute("loggedInUser", user); // Optional: set user in session
            
            JsonObject userJson = new JsonObject();
            userJson.addProperty("username", username);
            userJson.addProperty("username", password);
            userJson.addProperty("email", email);  // Add more properties as needed
            jsonResponse.add("user", userJson);
            
            
        } 
        else {
            jsonResponse.addProperty("success", false);
            jsonResponse.addProperty("message", "Invalid username or password");
        }
        
        pw.print(gson.toJson(jsonResponse));
        pw.flush();
		
		
	}

}
