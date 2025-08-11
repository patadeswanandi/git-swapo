// Simple button click - DOM Manipulation
        function changeText() {
            var message = document.getElementById('message');
            message.innerHTML = 'Button was clicked! 🎉 You learned DOM manipulation!';
            message.style.color = '#27ae60';
            message.style.fontWeight = 'bold';
        }

        // Dark mode toggle
        function toggleDarkMode() {
            var checkbox = document.getElementById('darkMode');
            if (checkbox.checked) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        }

        // Form submit
        function sendMessage(event) {
            event.preventDefault();
            document.getElementById('thanks').innerHTML = '✅ Thank you! Message sent successfully!';
            document.getElementById('thanks').style.color = '#27ae60';
            
            // Reset form after 2 seconds
            setTimeout(function() {
                event.target.reset();
                document.getElementById('thanks').innerHTML = '';
            }, 2000);
        }