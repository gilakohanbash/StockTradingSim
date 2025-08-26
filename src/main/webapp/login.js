/**
 * login.js: This JavaScript file handles the login process, 
 * including validating the user input, 
 * sending the login request to the server, 
 * and managing the user session.
 */
 
 
 document.addEventListener('DOMContentLoaded', () => {
	 
	 event.preventDefault();
	 console.log("Form submission triggered");
    // Handle login form submission
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault(); // This should stop the page from reloading
        // Log something here
        console.log('LOGIN FORM submitted');
        //event.preventDefault();  // Prevent default form submission behavior
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        console.log('username', username);
        console.log('password', password);
        
        // Prepare data to be sent to the server
        //const formData = new URLSearchParams();
        //formData.append('username', username);
        //formData.append('password', password);
        
       const user = {
        		username: username,
        		password: password
        };
        console.log('user', user);
        
        //const formData = new FormData(this); // "this" refers to the form
        //console.log('formData', formData)
        
        // Send data to LoginServlet using fetch
        fetch("http://localhost:8080/gkohanba_CSCI201_Assignment4/LoginServlet", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'  // Set the content type to application/json
            },
            body: JSON.stringify(user) 
        })
        .then(response => {
        	// Check if the response status is OK, which indicates that the response should contain JSON
        	if (!response.ok) {
        		throw new Error('Network response was not ok: ' + response.statusText);
        	}
        	return response.json();
        })
        .then(data => {
        	console.log("Checking Logged in user");
        	console.log("Full response data:", data);
            if (data.success) {
            	
    			/*"How do I use localStorage to store and retrieve my variables" (3 lines)
    			 * ChatGPT, GPT 3.5 , OpenAI, 19 April. 2024, chat.openai.com/chat.
    			 */

            	
            	localStorage.setItem('loggedInUser', JSON.stringify(data.user));  // Make sure data.user is not undefined
            	//localStorage.setItem('loggedInUser', JSON.stringify(data));
            	localStorage.setItem('username', JSON.stringify(data.username));
            	localStorage.setItem('password', JSON.stringify(data.password));
                console.log("loggedInUser just set:", localStorage.getItem('loggedInUser'));
                console.log("loggedInUser USERNAME:", localStorage.getItem('username'));
                console.log("loggedInUser PASSWORD:", localStorage.getItem('password'));
            	
            	window.location.href = 'index.html';  // Adjust the redirect as necessary
            } else {
                // Handle errors or unsuccessful login
            	//console.log('Erorr for: ' , data);
                alert('Login failed: ' + data.message);
            }
        })
        .catch(error => console.error('Error:', error));
    });

    // Handle registration form submission
    document.getElementById('signupForm').addEventListener('submit', function(event) {
   		
        event.preventDefault();  // Prevent default form submission behavior
        //event.preventDefault(); // This should stop the page from reloading
        // Log something here
        console.log('Form submitted');
        const email = document.getElementById('signupEmail').value;
        const username = document.getElementById('signupUsername').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        
        // Prepare a JavaScript object with the user data
        const user = {
            username: username,
            password: password,
            email: email
        };
        
     // Send data to RegisterServlet using fetch
        fetch("http://localhost:8080/gkohanba_CSCI201_Assignment4/RegisterServlet", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'  // Set the content type to application/json
            },
            body: JSON.stringify(user) 
        })
        .then(response => {
        	// Check if the response status is OK, which indicates that the response should contain JSON
        	if (!response.ok) {
        		throw new Error('Network response was not ok: ' + response.statusText);
        	}
        	return response.json();
        })
        .then(data => {
        	//console.log("Checking registered in user");
        	//console.log("Full response data:", data);
            if (data.success) {
            	//console.log("Logged in SUCCESS");
                // Redirect to home page or display success message
            	//localStorage.setItem('loggedInUser', JSON.stringify(data.user)); //local storage to keep track of logged in user
            	//localStorage.setItem('loggedInUser', JSON.stringify({ username: username }));
            	//console.log("Setting loggedInUser in localStorage:", data.user);
                localStorage.setItem('loggedInUser', JSON.stringify(data.user));  // Make sure data.user is not undefined
               // console.log("loggedInUser just set:", localStorage.getItem('loggedInUser'));

                window.location.href = 'index.html';  // Adjust the redirect as necessary
            } else {
                // Handle errors or unsuccessful registration
                alert('Registration failed: ' + data.message);
            }
        })
        .catch(error => {
        	console.error('Error:', error);
        	console.error('Error message:', error.message);
        	if (error.response) {
        		console.error('Error response status:', error.response.status);
        		console.error('Error response text:', error.response.statusText);
        	}
        });
    });
});
