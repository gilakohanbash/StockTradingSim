                                         const currentTrade = {
                                     	        ticker: trade.ticker,
                                     	        numStock: trade.numStock ,
                                     	        price: trade.numPrice,
                                     	  };
                                         
                                         
                                         submitButton.addEventListener('click', (function(currentTrade) {
                                             return function() {
                                            	 
                                            	 console.log("current trade", currentTrade);
                                            	 trade.ticker = currentTrade.ticker;
                                            	 console.log("trade ticker",trade.ticker);
                                            	 console.log("current trade", currentTrade);
                                            	 const quantityInput = document.getElementById('quantity-${trade.ticker}');
                                            	 const quantity = quantityInput.value;
                                            	 console.log("quant 1: ", quantity);
                                            	 
                                            	 //const BorS = document.getElementsByName("BS");
                                            	 
                                            	 //const BorS =  document.querySelector(`input[name="BS"]:checked`).value;
                                            	 const BorS =  document.querySelector(`input[name="BS-${trade.ticker}"]:checked`).value;
                                            	 console.log(`Ticker: ${trade.ticker}, Quantity: ${quantity}, Is Buy: ${isBuy}`);
                                            	 console.log("BorS: ", BorS);
                                            	 //console.log("BorS VALUE: ", BorS.value);
                                                 // Event listener code here using currentTrade
                                                 // which is a reference to the trade instance in the current iteration
                                            	 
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
                                             };
                                         })(trade));
                                         