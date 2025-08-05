// Step 1: Select DOM elements
        const counterDisplay = document.getElementById('counterDisplay');
        const clickButton = document.getElementById('clickButton');
        const resetButton = document.getElementById('resetButton');
        const milestone = document.getElementById('milestone');

        // Step 2: Initialize counter variable
        let clickCount = 0;

        // Step 3: Function to update the display
        function updateDisplay() {
            counterDisplay.textContent = clickCount;
            
            // Add milestone messages
            if (clickCount === 10) {
                milestone.textContent = "🎉 You reached 10 clicks!";
            } else if (clickCount === 25) {
                milestone.textContent = "🔥 25 clicks! You're on fire!";
            } else if (clickCount === 50) {
                milestone.textContent = "⭐ 50 clicks! Amazing dedication!";
            } else if (clickCount === 100) {
                milestone.textContent = "🏆 100 clicks! You're a champion!";
            } else if (clickCount > 100 && clickCount % 50 === 0) {
                milestone.textContent = `🚀 ${clickCount} clicks! Incredible!`;
            }
            
            // Change button text based on count
            if (clickCount > 20) {
                clickButton.textContent = "Keep Going!";
            } else if (clickCount > 50) {
                clickButton.textContent = "Unstoppable!";
            }
        }

        // Step 4: Add event listener to increment counter
        clickButton.addEventListener('click', function() {
            clickCount++;
            updateDisplay();
            
            // Add visual feedback
            clickButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                clickButton.style.transform = 'scale(1)';
            }, 100);
        });

        // Step 5: Add reset functionality
        resetButton.addEventListener('click', function() {
            clickCount = 0;
            updateDisplay();
            milestone.textContent = '';
            clickButton.textContent = 'Click Me!';
            
            // Visual feedback for reset
            counterDisplay.style.transform = 'scale(1.2)';
            setTimeout(() => {
                counterDisplay.style.transform = 'scale(1)';
            }, 200);
        });

        // Bonus: Keyboard support
        document.addEventListener('keydown', function(event) {
            if (event.code === 'Space') {
                event.preventDefault(); // Prevent page scroll
                clickCount++;
                updateDisplay();
            } else if (event.code === 'KeyR') {
                clickCount = 0;
                updateDisplay();
                milestone.textContent = '';
                clickButton.textContent = 'Click Me!';
            }
        });