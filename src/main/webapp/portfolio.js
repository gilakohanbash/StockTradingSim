
/**
 * This script controls the portfolio page's functionality, 
 * such as displaying the user's stock holdings, 
 * handling buy/sell transactions, 
 * and updating the portfolio data in real-time.
 */
 

 
 
document.addEventListener('DOMContentLoaded', function() {
	//fetchMoney();
    //fetchPortfolio();
    
    const logutLink =  document.getElementById('logoutLink');
    if (logutLink) {
    	logutLink.href = '#';
    	logutLink.addEventListener('click', function() {
            localStorage.removeItem('loggedInUser');
            window.location.href = 'index.html'; // Redirect to the home page or login page
        });
    }
    fetchPortfolio();
});


function logoutUser() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html'; // Redirect to login page
}



function executeTrade(ticker, numStock, price, isBuy) {
	
    // Construct an object to represent the trade
    const trade = {
    ticker: ticker,
    numStock: numStock,
    price: price,
    isBuy: isBuy
 
    };
	
   const username = JSON.parse(localStorage.getItem('username'));
   const password = JSON.parse(localStorage.getItem('password'));
   
    const user = {
	username: username,
	password: password
    };
   
   

    // Use fetch to send this object to your TradeServlet
    fetch("http://localhost:8080/gkohanba_CSCI201_Assignment4/TradeServlet", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ trade: trade.ticker, user: user }) 
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success message
        	trade.price = data.c; //ADDED
            alert(`SUCCESS: ${data.message}`);
        } else {
            // Show error message
            alert(`FAILED: ${data.message}`);
        }
    })
    .catch(error => {
        console.error('Error during trade execution:', error);
    });
}


function fetchPortfolio() {
	
	
    const buyButton = document.getElementById('buyButton');
	
	
    const username = JSON.parse(localStorage.getItem('username'));
    const password = JSON.parse(localStorage.getItem('password'));
    
     const user = {
		username: username,
		password: password
     };
    
     
    fetch("http://localhost:8080/gkohanba_CSCI201_Assignment4/PortfolioServlet", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user) 
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            document.getElementById('cash-balance').textContent = data.cashBalance.toFixed(2);
            document.getElementById('total-value').textContent = data.totalValue.toFixed(2);
            displayPortfolio(data.trades);
        } 
        else {
            console.error('Failed to fetch portfolio:', data.message);
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error fetching portfolio:', error);
        alert('Failed to fetch portfolio. Please try again later.');
    });
    
    
    
    function displayPortfolio(trades) {

        const portfolioContainer = document.getElementById('portfolioDisplay');
        portfolioContainer.innerHTML = ''; // Clear previous content

        if (trades.length === 0) {
            portfolioContainer.innerHTML = '<p>No stocks in your portfolio.</p>';
        } 
        else {


            trades.forEach(trade => {
            	
            	const symbol = trade.ticker;
            	const token = 'cnt6lm1r01qi1jjgqtv0cnt6lm1r01qi1jjgqtvg';
            	
            	const profileUrl = `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${token}`;
                    fetch(profileUrl)
                        .then(response => response.json())
                        .then(data => {
                            if (data.name) {
                            	companyName = data.name;
                            	return companyName;
                            } 
                            else {
                                throw new Error('Company profile not found');
                            }
                        })
                        .then(companyName => {
                            // Use companyName here.
                        	const quoteUrl = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`;
                                fetch(quoteUrl)
                                	.then(response => response.json())
                                    .then(data => {

                                    if (data.c !== undefined) {
                                    	const price = parseFloat(data.c);
                                    	const change = parseFloat(data.d);
                                    	const marketVal = trade.numStock*price;
                                        const quantity = trade.numStock;
                                        const totalCost = trade.numStock*trade.price; //get price from when was bought 
                                        const avgCost = totalCost/quantity;
                  	
                                        const stockCard = document.createElement('div');
                                        stockCard.classList.add('stock-card');
                                            	
                                        const table = document.createElement('table');
                                        table.classList.add('portfolio-table'); // Make sure to define this class in your CSS
                                        table.innerHTML = `<tr><th colspan="2">${trade.ticker} - ${companyName}</th></tr>`;
                                                
                                        

                                                
                                         const row1 = table.insertRow();
                                         row1.classList.add('stock-row1'); // Define this class in CSS for styling
                                         const row2 = table.insertRow();
                                         row2.classList.add('stock-row2'); // Define this class in CSS for styling
                                                
                                         const row3 = table.insertRow();
                                         row3.classList.add('stock-row3'); // Define this class in CSS for styling
                                                
                                         const row4 = table.insertRow();
                                         row4.classList.add('stock-row4');
                                         
                                         const numStockCell = row1.insertCell();
                                         numStockCell.innerHTML = `Quanity: &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;${trade.numStock}`;
                                         numStockCell.style.textAlign = "right";
                                         
                                         
                                         const changeCell = row1.insertCell();
                                         let changeIconHTML = '';

                                         if (change < 0) {
                                        	    changeCell.innerHTML = `Change: &emsp;&emsp;&emsp; <span class="stock-change-negative"><i class="fa fa-caret-down"></i>${change.toFixed(2)}</span>`;
                                        	} else {
                                        	    changeCell.innerHTML = `Change: &emsp;&emsp;&emsp; <span class="stock-change-positive"><i class="fa fa-caret-up"></i>${change.toFixed(2)}</span>`;
                                        	}

                                         
                                         const numAvgCell  = row2.insertCell();
                                         numAvgCell.innerHTML = `Avg. Cost/Share: &emsp;${avgCost.toFixed(2)}`;
                                         numAvgCell.style.textAlign = "right";
                                         const currentPriceCell  = row2.insertCell();
                                         currentPriceCell.innerHTML = `Current price: &emsp;${price.toFixed(2)}`;
                                         currentPriceCell.style.textAlign = "left";
                                         
                                         const totalCostCell  = row3.insertCell();
                                         totalCostCell.innerHTML = `Total Cost: &emsp;&emsp;&emsp;&emsp;${totalCost.toFixed(2)}`;
                                         totalCostCell.style.textAlign = "right";
                                         const marketValCell  = row3.insertCell();
                                         marketValCell.innerHTML = `Market Value: &emsp;${marketVal.toFixed(2)}`;
                                         marketValCell.style.textAlign = "left";
                                         
                                         const tableBottom = document.createElement('table');
                                         tableBottom.classList.add('portfolio-table-B'); // Make sure to define this class in your CSS
                                         
                                         
                                         const quantRow = tableBottom.insertRow();
                                         quantRow.classList.add('quant-row'); // Define this class in CSS for styling
                                         
                                         const buySellRow = tableBottom.insertRow();
                                         buySellRow.classList.add('buy-sell-row'); // Define this class in CSS for styling
                                         
                                         const submitRow = tableBottom.insertRow();
                                         submitRow.classList.add('submit-row'); // Define this class in CSS for styling

                            
                                         const quantityInputCell = quantRow.insertCell();
                                         quantityInputCell.innerHTML = `Quantity: <input type="text" id="quantity-${trade.ticker}"  class="quantity-text" min="1">`;
                                         quantityInputCell.style.textAlign = "center";
                                         quantityInputCell.colSpan = "2"; // Make the input field span across two columns
                                         
                                         //buyButton
                                         const buyButtonCell = buySellRow.insertCell();
                                         buyButtonCell.innerHTML = `<input type="radio" id="buy-${trade.ticker}" name="BS-${trade.ticker}" value="buy" > BUY`;
                                         buyButtonCell.style.textAlign = "right";
                                         
                                         // Create the sell button cell
                                         const sellButtonCell = buySellRow.insertCell();
                                         sellButtonCell.innerHTML = `<input type="radio" id="sell-${trade.ticker}" name="BS-${trade.ticker}" value="sell" > SELL`;
                                         sellButtonCell.style.textAlign = "left";
                                         sellButtonCell.colSpan = "2";
                                   
                                         
                                         const submitButton = document.createElement('button');
                                         submitButton.className = 'submit-button';
                                         submitButton.textContent = 'Submit';
                                         submitButton.dataset.ticker = trade.ticker;
                                         
                                         
                                         const submitButtonCell =submitRow.insertCell();
                                         submitButtonCell.appendChild(submitButton);
                                         //submitButtonCell.innerHTML = '<button class="submit-button">Submit</button>';
                                         submitButtonCell.style.textAlign = "center";
                                         submitButtonCell.colSpan = "2";

                                         
                                         //now append new table to main table
                                         
                                         const lastCell = row4.insertCell();
                                         lastCell.colSpan = "2";
                                         lastCell.style.textAlign = "center";
                                         lastCell.appendChild(tableBottom);
                                         
                                         
                                         
                                         
                                         // Add table to stock card and stock card to the portfolio container
                                         stockCard.appendChild(table);
                                        // stockCard.appendChild(quantity2Container);
                                         portfolioContainer.appendChild(stockCard);
                                         
                                         
                                         submitButton.addEventListener('click', function() {
                                        	 
                                             const currentTrade = {
                                          	        ticker: trade.ticker,
                                          	        numStock: trade.numStock ,
                                          	        price: price.toFixed(2),
                                          	  };
                                        	 
                                        	 
                                             console.log("currentTrade:" , currentTrade);
                                             
                                        	 const quantityInput = document.getElementById(`quantity-${trade.ticker}`);
                                        	 console.log("quantityInput:" , quantityInput);
                                        	 const quantity = quantityInput.value;
                                        	 
                                       	  if (quantity< 1 || quantity === '') {
                                  		    alert('FAILED: Transaction not possible - Quantity must be at least 1');
                                  		    return;
                                  		  }
                                        	 console.log("quant 1: ", quantity);
                                        	 const BorS =  document.querySelector(`input[name="BS-${trade.ticker}"]:checked`).value;
                                        	 //console.log(`Ticker: ${trade.ticker}, Quantity: ${quantity}, Is Buy: ${isBuy}`);
                                        	 console.log("BorS: ", BorS);
                                        	 

                                        	 
                                        	 if (BorS == 'buy') {
                                        		 trade.isBuy = true;
                                        	 }
                                        	 else {
                                        		 trade.isBuy = false;;
                                        	 }
                                        	 
                                             
                                             const tempTicker = trade.ticker;
                                             const tempQuant = parseInt(quantity, 10);
                                             console.log("quant 2: ", tempQuant);
                                             const tempPrice = price;
                                             const tempBuy = trade.isBuy;
                                             
                                             
                                             const tempTrade = {
                                            	        ticker: tempTicker,
                                            	        numStock: tempQuant ,
                                            	        price: tempPrice,
                                            	        isBuy: tempBuy
                                            	     
                                            	        };
                                             
                                            console.log("Trade", tempTrade);
                                        	executeTrade(tempTrade);
                                        	window.location.href = 'portfolio.html'; 
                                             
                                             // Additional checks and execution logic
                                            // console.log(`Processing trade for ${currentTrade.ticker} with quantity ${quantity} and isBuy ${isBuy}`);
                                             // Call executeTrade or similar function here
                                         });
                                         
                                                 
                                         
                                    
                                    } 
                                    else {
                                    	throw new Error('Stock quote not found');
                                    }
                                    
                                 });

                
                        })
            });

           // portfolioContainer.appendChild(table);
        }
    }
}
