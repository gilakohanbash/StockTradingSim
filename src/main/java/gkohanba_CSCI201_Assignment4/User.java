package gkohanba_CSCI201_Assignment4;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/*
 * Make a User class with variables like 
 * username
 * password
 * email
 * balance
 */

public class User {
	
    private String username;
    private String password;
    private String email;
    private double balance;
    
    
    public User(String username, String password, String email, double balance) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.balance = 50000;
    }
    
    public User (String username, String password) {
        this.username = username;
        this.password = password;
    }

    //getters and setters
    
    public String getName() {
    	return username;
    	
    }
    public String getPass() {
    	return password;
    	
    }
    public String getEmail() {
    	return email;
    	
    }
    public double getBalance() {
    	return balance;
    	
    }
    public void setName(String newUser) {
    	this.username = newUser;
    	
    }
    public void setPass(String newPass) {
    	this.password = newPass;
    }
    public void setEmail(String newEmail) {
    	this.email = newEmail;
    	
    }
    public void setBalance(double newBal) {
    	this.balance = newBal;
    	
    }
    

	

}
