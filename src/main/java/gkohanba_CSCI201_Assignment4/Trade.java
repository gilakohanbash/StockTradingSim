package gkohanba_CSCI201_Assignment4;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/*
 * Make a Trade class with variables like 
 * ticker, 
 * numStock, 
 * price 
 * and other variables which you think are important 
 * for storing details of a Trade.
 */

public class Trade {
	
	private String ticker;
	private int numStock;
	private double price;
	private boolean isBuy;
	
	public Trade (String ticker_, int numStock_, double price_, boolean isBuy_) {
		this.ticker = ticker_;
		this.numStock = numStock_;
		this.price = price_;
		this.isBuy = isBuy_;
	}
	
	public Trade (String ticker_, int numStock_, double price_) {
		this.ticker = ticker_;
		this.numStock = numStock_;
		this.price = price_;
	}
	
	
	public String getTicker() {
		return ticker;
	}
	public int getNum() {
		return numStock;
	}
	public double getPrice() {
		return price;
	}
	public boolean getIsBuy() {
		return isBuy;
	}
	
	public void setTicker(String ticker_) {
		this.ticker = ticker_;
	}
	public void setNum(int numStock_) {
		this.numStock = numStock_;
	}
	public void setPrice(double price_) {
		this.price = price_;
	}
	public void setisBuy(boolean isBuy_) {
		this.isBuy= isBuy_;
	}
	
	
	
	

}
