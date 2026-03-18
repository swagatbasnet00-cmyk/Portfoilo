// ===== CUSTOM JAVASCRIPT =====
// This file demonstrates my JavaScript skills separately

// Wait for the DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio page loaded. JavaScript is working!');
    
    // Initialize all event listeners
    initEventListeners();
    
    // Add a welcome message (demonstrates DOM manipulation on load)
    showWelcomeMessage();
});

// Main function to initialize all event listeners
function initEventListeners() {
    
    // ===== HTML SECTION =====
    const htmlLink = document.getElementById('htmlLink');
    if (htmlLink) {
        htmlLink.addEventListener('click', function(event) {
            event.preventDefault();
            alert('This link demonstrates an HTML anchor tag with JavaScript event handling!');
        });
    }
    
    // ===== BOOTSTRAP SECTION =====
    const bootstrapBtn = document.getElementById('bootstrapBtn');
    if (bootstrapBtn) {
        bootstrapBtn.addEventListener('click', function() {
            showBootstrapAlert();
        });
    }
    
    // ===== JAVASCRIPT SECTION EXAMPLES =====
    
    // Example 1: DOM Manipulation - Change Text
    const changeTextBtn = document.getElementById('changeTextBtn');
    if (changeTextBtn) {
        changeTextBtn.addEventListener('click', changeText);
    }
    
    // Example 1: DOM Manipulation - Change Color
    const colorTextBtn = document.getElementById('colorTextBtn');
    if (colorTextBtn) {
        colorTextBtn.addEventListener('click', changeTextColor);
    }
    
    // Example 2: Calculate Sum
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateSum);
    }
    
    // Example 3: Add List Item
    const addItemBtn = document.getElementById('addItemBtn');
    if (addItemBtn) {
        addItemBtn.addEventListener('click', addListItem);
    }
    
    // Additional interactive features
    
    // Smooth scroll for anchor links (enhancement)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== JAVASCRIPT FUNCTIONS =====

// Welcome message function
function showWelcomeMessage() {
    // Create a small notification banner
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'alert alert-info alert-dismissible fade show position-fixed bottom-0 end-0 m-3';
    welcomeDiv.setAttribute('role', 'alert');
    welcomeDiv.style.zIndex = '9999';
    welcomeDiv.innerHTML = `
        <strong>Welcome!</strong> JavaScript is active and running.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    document.body.appendChild(welcomeDiv);
    
    // Auto dismiss after 3 seconds
    setTimeout(() => {
        if (welcomeDiv) {
            welcomeDiv.remove();
        }
    }, 3000);
}

// Function to show Bootstrap alert
function showBootstrapAlert() {
    // Using Bootstrap's alert component via JavaScript
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-50 start-50 translate-middle';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.style.zIndex = '10000';
    alertDiv.innerHTML = `
        <strong>Success!</strong> This is a Bootstrap-styled button triggering a JavaScript alert!
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    document.body.appendChild(alertDiv);
    
    // Auto dismiss after 2 seconds
    setTimeout(() => {
        if (alertDiv) {
            alertDiv.remove();
        }
    }, 2000);
}

// Function to change text content
function changeText() {
    const demoText = document.getElementById('demo-text');
    if (demoText) {
        demoText.innerHTML = 'You clicked the button! The text is updated using JavaScript!';
        demoText.style.fontSize = '1.2em';
        demoText.style.transition = 'all 0.3s';
        
        // Log the action to console (demonstrates console usage)
        console.log('Text changed successfully');
    }
}

// Function to change text color
function changeTextColor() {
    const demoText = document.getElementById('demo-text');
    if (demoText) {
        if (demoText.style.color === 'red') {
            demoText.style.color = '';
            demoText.style.fontWeight = 'normal';
        } else {
            demoText.style.color = 'red';
            demoText.style.fontWeight = 'bold';
        }
    }
}

// Function to calculate sum
function calculateSum() {
    // Get input elements
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const resultElement = document.getElementById('sum-result');
    
    // Get values and convert to numbers
    let num1 = parseFloat(num1Input.value);
    let num2 = parseFloat(num2Input.value);
    
    // Validate inputs
    if (isNaN(num1) || isNaN(num2)) {
        resultElement.innerHTML = '❌ Please enter valid numbers in both fields.';
        resultElement.style.color = 'red';
        resultElement.style.fontWeight = 'bold';
        return;
    }
    
    // Calculate sum
    let sum = num1 + num2;
    
    // Display result with formatting
    resultElement.innerHTML = `✅ The sum of ${num1} + ${num2} = <strong>${sum}</strong>`;
    resultElement.style.color = 'green';
    resultElement.style.fontSize = '1.1em';
    
    // Add to calculation history
    addToHistory(num1, num2, sum);
}

// Function to add calculation to history (demonstrates array and localStorage)
let calculationHistory = [];

function addToHistory(num1, num2, result) {
    const calculation = {
        timestamp: new Date().toLocaleTimeString(),
        num1: num1,
        num2: num2,
        result: result
    };
    
    calculationHistory.push(calculation);
    
    // Store in localStorage (demonstrates Web API usage)
    localStorage.setItem('calcHistory', JSON.stringify(calculationHistory));
    
    console.log('Calculation saved to history:', calculation);
}

// Function to add item to dynamic list
function addListItem() {
    const list = document.getElementById('dynamic-list');
    
    if (list) {
        // Create new list item
        const newItem = document.createElement('li');
        const itemCount = list.children.length + 1;
        
        // Set content and classes
        newItem.textContent = `Dynamic Item ${itemCount} (added at ${new Date().toLocaleTimeString()})`;
        newItem.className = 'list-group-item';
        
        // Add delete button to each new item (demonstrates advanced DOM manipulation)
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '×';
        deleteBtn.className = 'btn btn-sm btn-danger float-end';
        deleteBtn.style.padding = '0 5px';
        deleteBtn.onclick = function() {
            this.parentElement.remove();
            console.log('Item removed from list');
        };
        
        newItem.appendChild(deleteBtn);
        
        // Add to list
        list.appendChild(newItem);
        
        // Log action
        console.log(`Item added to list. Total items: ${list.children.length}`);
    }
}

// Additional JavaScript features

// Function to get current date/time (demonstrates Date object)
function getCurrentDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return now.toLocaleDateString('en-US', options);
}

// Function to validate email format (demonstrates Regular Expressions)
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to fetch data (demonstrates Promises/Fetch API - commented out as it's advanced)
/*
function fetchUserData() {
    fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => response.json())
        .then(data => {
            console.log('User data fetched:', data);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });
}
*/

// Keyboard shortcut example (demonstrates event handling)
document.addEventListener('keydown', function(event) {
    // Press 'H' to show help
    if (event.key === 'h' || event.key === 'H') {
        alert('Keyboard Shortcut Help:\n- Click buttons to see JavaScript in action\n- Check the console (F12) for more demos');
    }
});

// Example of error handling (try-catch)
function safeJSONParse(jsonString) {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        console.error('Error parsing JSON:', error);
        return null;
    }
}

// Export functions if using modules (for modern JavaScript)
/*
export {
    calculateSum,
    addListItem,
    validateEmail
};
*/