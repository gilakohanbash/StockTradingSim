
document.addEventListener('DOMContentLoaded', function () {

	
	checkLoginStatusAndUpdateUI();
	document.getElementById('logoutLink').addEventListener('click', function(event) {
	    event.preventDefault(); // Prevent the default anchor click behavior
	    logoutUser(); // Call a function that handles the logout process
	});
	
    const mainContainer = document.createElement('div');
    mainContainer.className = 'main-container';

    // Container for stock details (including the quantity and buy button)
    const stockDetailsContainer = document.createElement('div');
    stockDetailsContainer.className = 'stock-details-container';
    
    // ... create and append children to stockDetailsContainer as you have in your existing code ...

    // Container for price change details
    const priceChangeContainer = document.createElement('div');
    priceChangeContainer.className = 'price-change-container';
    		
    const changePercentGreen = document.createElement('div');
    changePercentGreen.className = 'change-percent-green';
    
    
    const changePercentRed = document.createElement('div');
    changePercentRed.className = 'change-percent-red';
    		
    		
	const quantityText = document.getElementById('quantity-text');
    const searchButton = document.getElementById('searchButton');
    const buyButton = document.getElementById('buyButton');
    const stockSearchInput = document.getElementById('stockSearch');
    const searchResults = document.getElementById('searchResults');
    const apiKey = 'cnt6lm1r01qi1jjgqtv0cnt6lm1r01qi1jjgqtvg'; //my API key 
    
  searchButton.addEventListener('click', function () {
        const stockSymbol = stockSearchInput.value.trim().toUpperCase();
        if (stockSymbol) {
            searchResults.innerHTML = ''; // Clear previous
            mainContainer.innerHTML = '';
            stockDetailsContainer.innerHTML = '';
            priceChangeContainer.innerHTML = '';
            changePercentRed.innerHTML = '';
            changePercentGreen.innerHTML = '';
            //get company profile
            //fetchCompanyProfile(stockSymbol, apiKey)
            fetchChangeQuote(stockSymbol, apiKey)
                .then(() => {
                    //now you can get the price stuff
                    //return fetchStockQuote(stockSymbol, apiKey);
                	return fetchCompanyProfile(stockSymbol, apiKey);
                })
                .catch(error => {
                    console.error('Error in fetching data:', error);
                    searchResults.textContent = 'Failed to load data. Please try again later.';
                });
        } else {
            alert('Please enter a stock symbol.');
        }
    });

    function fetchCompanyProfile(symbol, token) {
		
        const profileUrl = `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${token}`;
        return fetch(profileUrl)
            .then(response => response.json())
            .then(data => {
                if (data.name) {
                    displayCompanyProfile(data);
                    fetchStockQuote(symbol, apiKey);
                    //displayCompanyInfo(data);
                } else {
                    throw new Error('Company profile not found');
                }
            });
    }
    
      function fetchCompanyInfo(symbol, token) {
		
        const profileUrl = `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${token}`;
        return fetch(profileUrl)
            .then(response => response.json())
            .then(data => {
                if (data.name) {
                    displayCompanyInfo(data);
                    //displayCompanyInfo(data);
                } else {
                    throw new Error('Company profile not found');
                }
            });
    }

    function fetchStockQuote(symbol, token) {
        const quoteUrl = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`;
        return fetch(quoteUrl)
            .then(response => response.json())
            .then(data => {
                if (data.c !== undefined) {
                    displayStockQuote(data);
                    fetchCompanyInfo(symbol, token);
                  
                } else {
                    throw new Error('Stock quote not found');
                }
            });
    }
    
    
    function fetchChangeQuote(symbol, token) {
        const quoteUrl = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`;
        return fetch(quoteUrl)
            .then(response => response.json())
            .then(data => {
            	//JSON.parse(data);
            	//console.log(data);
                if (data.c !== undefined) {
                	console.log(data);
                	//displayChangeQuote(data) ;
                	//price details stuff - upper right corner
                	searchResults.innerHTML = '';
                	mainContainer.innerHTML = '';
                	
              	  
              	const priceDetailsContainer = document.createElement('div');
                priceDetailsContainer.className = 'price-details-container';
                
                
              	const priceDetailsContainerRed = document.createElement('div');
                priceDetailsContainerRed.className = 'price-details-container-red';

                
              	const priceDetailsContainerGreen = document.createElement('div');
                priceDetailsContainerGreen.className = 'price-details-container-green';


                // First row: Last Price
                const lastPriceRow = document.createElement('div');
                lastPriceRow.className = 'price-detail-row';
                lastPriceRow.innerHTML = `${data.c.toFixed(2)}`;

                // Second row: Change arrow, amount, and percent
                const changeRow = document.createElement('div');
                changeRow.className = 'price-detail-row2';
                const changeIcon1 = document.createElement('i');
                changeIcon1.className = data.d < 0 ? 'fa fa-caret-down red' : 'fa fa-caret-up green';
                changeRow.appendChild(changeIcon1);
                changeRow.innerHTML += `${data.d.toFixed(2)} (${data.dp.toFixed(2)}%)`;

                // Third row: Date and time
                const dateTimeRow = document.createElement('div');
                dateTimeRow.className = 'price-detail-row3';
                dateTimeRow.textContent = new Date().toLocaleString(); // Format this as desired

                
                if (data.d < 0) {
                	
                    // Append rows to the container
                	priceDetailsContainerRed.appendChild(lastPriceRow);
                	priceDetailsContainerRed.appendChild(changeRow);
                	priceDetailsContainerRed.appendChild(dateTimeRow);

                      // Append the container to the main search results container
                     mainContainer.appendChild(priceDetailsContainerRed);
                	
                }
                else {
                	
                	priceDetailsContainerGreen.appendChild(lastPriceRow);
                	priceDetailsContainerGreen.appendChild(changeRow);
                	priceDetailsContainerGreen.appendChild(dateTimeRow);

                      // Append the container to the main search results container
                     mainContainer.appendChild(priceDetailsContainerGreen);
                	
                }
                
                
             } 
            else {
            	throw new Error('Stock quote not found');
            }
            
            });
    }
    
    

   

    function displayCompanyProfile(data) {
        // Create and insert company profile data into the searchResults div
        // Implement this based on the structure of the company profile response and your page design
    	
    	searchResults.innerHTML = '';
    	
    	
    	
    	
    	//checked if logged in and give different if it is
    	const loggedInUserString = localStorage.getItem('loggedInUser');
        let loggedInUser = null;
        if (loggedInUserString && loggedInUserString !== "undefined") {
            try {
                loggedInUser = JSON.parse(loggedInUserString);
            } catch (e) {
                console.error("Error parsing loggedInUser JSON:", e);
            }
        }
        
        if (loggedInUser) {
        	searchResults.innerHTML = '';
        	
   
             const quantity = document.createElement('p'); // Make sure these IDs exist in your HTML
             const quantityContainer = document.createElement('div');
             quantityContainer.className = 'QuantSection';

            // Set current stock symbol as a data attribute to use later in buy button event
            stockSearchInput.dataset.currentSymbol = data.ticker;
        	
        	const ticker = document.createElement('p');
        	const companyName = document.createElement('p');
        	const tradingExchange = document.createElement('p');
        	const marketOpen  = document.createElement('p');
        	const summary  = document.createElement('p');
        	//const LoggedIN  = document.createElement('p');
        	const line = document.createElement('hr');
        	
        	ticker.innerHTML = `<strong>${data.ticker}</strong>`
        	companyName.innerHTML = `${data.name}`;
        	tradingExchange.innerHTML = `${data.exchange}`;
        	quantity.innerHTML  = 'Quantity:';
        	marketOpen.innerHTML = `Market is Open`;
        	summary.textContent = `Summary`;
        	//LoggedIN.textContent = `LOGGED IN`;
        	
        	
        	ticker.className = 'stock-details-container';
        	companyName.className = 'stock-details-container';
        	tradingExchange.className = 'stock-details-container';
        	marketOpen.className = 'logged-in-bottom';
        	summary.className = 'logged-in-bottom';
        	
        	
        	
        	stockDetailsContainer.appendChild(ticker);
        	stockDetailsContainer.appendChild(companyName);
        	stockDetailsContainer.appendChild(tradingExchange);
        	mainContainer.insertBefore(stockDetailsContainer, mainContainer.firstChild);
        	
        	quantity.className = 'QuantSection'; 
        	quantityText.className = 'QuantSection';
        	buyButton.className = 'trade-section';
        	
        	 quantityContainer.appendChild(quantity);
        	 quantityContainer.appendChild(quantityText);
        	searchResults.appendChild(mainContainer);
        	searchResults.appendChild(quantityContainer);
        	searchResults.appendChild(buyButton);
        	searchResults.appendChild(marketOpen);
        	searchResults.appendChild(summary);
        	//searchResults.appendChild(LoggedIN);
        	searchResults.appendChild(line);
        	
        	
        	return;
        }
    	
    	
    	// Check if the data includes the company name
    	if (data.name) {
		
        	const ticker = document.createElement('p');
        	const companyName = document.createElement('p');
        	const tradingExchange = document.createElement('p');
        	const summary  = document.createElement('p');
        	const line = document.createElement('hr');
        	
        	
        	ticker.textContent = `${data.ticker}`
        	companyName.textContent = `${data.name}`;
        	tradingExchange.textContent = `${data.exchange}`;
        	summary.textContent = `Summary`;
        	
        	
        	ticker.className = 'ticker-info';
        	companyName.className = 'first-info';
        	tradingExchange.className = 'first-info';
        	summary.className = 'first-info';
        	
        	
        	
        	// Append the new element to the searchResults div
        	searchResults.appendChild(ticker);
        	searchResults.appendChild(companyName);
        	searchResults.appendChild(tradingExchange);
        	searchResults.appendChild(summary);
        	searchResults.appendChild(line);
        	
        	
    	} 
    	else {
        	searchResults.textContent = 'Company name not found.';
    	}
    
    
    }


    function displayStockQuote(data) {

    	//checked if logged in and give different if it is
    	const loggedInUserString = localStorage.getItem('loggedInUser');
        let loggedInUser = null;
        if (loggedInUserString && loggedInUserString !== "undefined") {
            try {
                loggedInUser = JSON.parse(loggedInUserString);
            } catch (e) {
                console.error("Error parsing loggedInUser JSON:", e);
            }
        }
        
        if (loggedInUser) {
        	
        	const highPrice = document.createElement('p');
			highPrice.className = 'stockSummary';
			highPrice.textContent = `High Price: ${data.h}`;
			
			const lowPrice = document.createElement('p');
			lowPrice.className = 'stockSummary';
			lowPrice.textContent = `Low Price: ${data.l}`;
			
			const openPrice  = document.createElement('p')
			openPrice.className = 'stockSummary';
			openPrice.textContent = `Open Price: ${data.o}`;
			
			
			const closePrice = document.createElement('p');
			closePrice.className = 'stockSummary';
			closePrice.textContent = `Close Price: ${data.pc}`;
        	
        	
        	
        	// Append the new element to the searchResults div
			searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(highPrice);
        	searchResults.appendChild(lowPrice);
        	searchResults.appendChild(openPrice);
        	searchResults.appendChild(closePrice);
        	searchResults.appendChild(document.createElement('br'));
        	
        	
        	return;
        }
    	
        	const highPrice = document.createElement('p');
			highPrice.className = 'stock-info';
			highPrice.textContent = `High Price: ${data.h}`;
			
			const lowPrice = document.createElement('p');
			lowPrice.className = 'stock-info';
			lowPrice.textContent = `Low Price: ${data.l}`;
			
			const openPrice  = document.createElement('p')
			openPrice.className = 'stock-info';
			openPrice.textContent = `Open Price: ${data.o}`;
			
			
			const closePrice = document.createElement('p');
			closePrice.className = 'stock-info';
			closePrice.textContent = `Close Price: ${data.pc}`;

        	
        	// Append the new element to the searchResults div
        	searchResults.appendChild(highPrice);
        	searchResults.appendChild(lowPrice);
        	searchResults.appendChild(openPrice);
        	searchResults.appendChild(closePrice);
    
    }

    
    
    function displayCompanyInfo(data) {

        	const IPOdate = document.createElement('p');
        	const marketCap = document.createElement('p');
        	const shareOut  = document.createElement('p');
        	const website  = document.createElement('p');
        	const phone  = document.createElement('p');
        	const compInfo  = document.createElement('p');
        	const line = document.createElement('hr')
        	
        	IPOdate.className = 'company-info';
        	marketCap.className = 'company-info';
        	shareOut.className = 'company-info';
        	website.className = 'company-info';
        	phone.className = 'company-info';
        	

        	compInfo.innerHTML = `<strong>Company Information</strong>`;
        	IPOdate.innerHTML = `<strong>IPO Date:</strong> ${data.ipo}`;
        	marketCap.innerHTML = `<strong>Market Cap ($M):</strong> ${data.marketCapitalization}`;
        	shareOut.innerHTML = `<strong>Share Outstanding:</strong> ${data.shareOutstanding}`;
        	website.innerHTML = `<strong>Website:</strong> ${data.weburl}`;
        	phone.innerHTML = `<strong>Phone:</strong> ${data.phone}`;
        	
        	
        	// Append the new element to the searchResults div
        	searchResults.appendChild(line);
        	searchResults.appendChild(compInfo);
        	searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(IPOdate);
        	searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(marketCap);
        	searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(shareOut);
        	searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(website);
        	searchResults.appendChild(document.createElement('br'));
        	searchResults.appendChild(phone);
    
    }
    
    //function for a logged in user
    function updateHomePageForLoggedInUser(user) {
    	
        document.getElementById('loginLink').style.display = 'none';
        document.getElementById('portfolioLink').style.display = 'block';
        document.getElementById('logoutLink').style.display = 'block';
        

        const loginSignUpLink = document.getElementById('loginSignUpLink'); // Adjust this id to match your HTML
        if (loginSignUpLink) {
            loginSignUpLink.textContent = 'Logout';
            loginSignUpLink.href = '#';
            loginSignUpLink.addEventListener('click', function() {
                localStorage.removeItem('loggedInUser');
                window.location.href = 'index.html'; // Redirect to the home page or login page
            });
        }

    }
    
    function logoutUser() {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'index.html'; // Redirect to login page
    }
    
    function checkLoginStatusAndUpdateUI() {
    	
        const loggedInUserString = localStorage.getItem('loggedInUser');

        // Debug: Log the raw string from localStorage
        console.log("Raw loggedInUser string from localStorage:", loggedInUserString);
    	
        
        let loggedInUser = null;
        if (loggedInUserString && loggedInUserString !== "undefined") {
            try {
                loggedInUser = JSON.parse(loggedInUserString);
            } catch (e) {
                console.error("Error parsing loggedInUser JSON:", e);
            }
        }
        
        
       //const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (loggedInUser) {
            document.getElementById('loginLink').style.display = 'none';
            document.getElementById('portfolioLink').style.display = 'block';
            document.getElementById('logoutLink').style.display = 'block';
        } else {
            document.getElementById('loginLink').style.display = 'block';
            document.getElementById('portfolioLink').style.display = 'none';
            document.getElementById('logoutLink').style.display = 'none';
        }
    }
    
    
    buyButton.addEventListener('click', function() {
    	
    	//console.log(data);
        const quantity = parseInt(quantityText.value, 10);
        const symbol = stockSearchInput.dataset.currentSymbol;
        const token = 'cnt6lm1r01qi1jjgqtv0cnt6lm1r01qi1jjgqtvg';
        
        
        console.log(quantity);
        console.log(symbol);
        
        if (isNaN(quantity) || quantity < 1) {
            alert('FAILED: Purchase not possible - Quantity must be at least 1');
            return;
        }
        
        const username = localStorage.getItem('username');
        const password = localStorage.getItem('password');
        
        console.log("BUTTON USERNAME: ",username);
        
        
        //double currentPrice = -1;
        const quoteUrl = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`;
        fetch(quoteUrl)
            .then(response => response.json())
            .then(data => {
            	//JSON.parse(data);
            	//console.log(data);
            	const currentPrice =  data.c;
            	console.log(currentPrice)
                if (data.c !== undefined) {
                	console.log(data);
                	
                    const trade = {
                    ticker: symbol,
                    numStock: quantity,
                    price: currentPrice,
                    isBuy: true
                 
                    };

                    
                    // Call the executeTrade function
                    executeTrade(trade);
                	
                } 
                else {
                    throw new Error('Stock quote not found');
                }
            });

        //console.log(HERE);

    });
    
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
    
    
    
});




