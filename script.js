const clickButton = document.getElementById('clickButton');
const counterDisplay = document.getElementById('counter');
let counter = 0;
clickButton.addEventListener('click', function() {
    counter++;
    
    counterDisplay.textContent = counter;
});