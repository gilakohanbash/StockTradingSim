package gkohanba_CSCI201_Assignment4;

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

/**
 * Servlet implementation class RegisterServlet
 */
@WebServlet("/RegisterServlet")
public class RegisterServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public RegisterServlet() {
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
		User user = gson.fromJson(request.getReader(), User.class);
		//User user = new Gson().fromJson(request.getReader(), User.class);
		
		String username = user.getName();
		String password = user.getPass();
		String email = user.getEmail();
		Double balance = user.getBalance();
		
		
		
		//Gson gson = new Gson();
		
		if (username == null || username.isBlank() || password == null || password.isBlank() ||
				email == null || email.isBlank()) {
			
			/*response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
			String error = "User info missing";
			pw.write(gson.toJson(error));
			pw.flush();*/
            JsonObject responseJson = new JsonObject();
            responseJson.addProperty("success", false);
            responseJson.addProperty("message", "User info missing");
            pw.write(gson.toJson(responseJson));
            return;
			
			}
		
		int userID = JDBCConnector.registerUser(username, password, email);
		if (userID == -1 ) {
			
			/*"How do I show an error message on the user end in my servlet?" (3 lines)
			 * ChatGPT, GPT 3.5 , OpenAI, 18 April. 2024, chat.openai.com/chat.
			 */
            JsonObject responseJson = new JsonObject();
            responseJson.addProperty("success", false);
            responseJson.addProperty("message", "Username is taken");
            pw.write(gson.toJson(responseJson));
		}
		else if (userID == -2 ) {
			/*response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
			String error = "Email is already registered";
			pw.write(gson.toJson(error));
			pw.flush();*/
            JsonObject responseJson = new JsonObject();
            responseJson.addProperty("success", false);
            responseJson.addProperty("message", "Email is already registered");
            pw.write(gson.toJson(responseJson));
		}
		else {
			/*response.setStatus(HttpServletResponse.SC_OK);
			pw.write(gson.toJson(userID));
			pw.flush();*/
			//request.getSession().setAttribute("loggedInUser", user);
			
			//const loggedInUserString = localStorage.getItem('loggedInUser');
			//console.log("Raw loggedInUser string from localStorage:", loggedInUserString);
			
            JsonObject responseJson = new JsonObject();
            responseJson.addProperty("success", true);
            responseJson.addProperty("message", "Registration successful");
            responseJson.addProperty("userID", userID);
            
            JsonObject userJson = new JsonObject();
            userJson.addProperty("username", username);
            userJson.addProperty("username", password);
            userJson.addProperty("email", email);  // Add more properties as needed
            responseJson.add("user", userJson);
            
            pw.write(new Gson().toJson(responseJson));
           // pw.write(gson.toJson(responseJson));
		}
		
	
	
	}
	
}
