package gkohanba_CSCI201_Assignment4;


//This class is user for the TradeServlet to parse both a trade and user



class TradeUser {
    private User user;
    private Trade trade;
    
    TradeUser(User user_, Trade trade_) {
    	this.user = user_;
    	this.trade = trade_;
    }

    // Getters and Setters
    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Trade getTrade() {
        return trade;
    }

    public void setTrade(Trade trade) {
        this.trade = trade;
    }
}