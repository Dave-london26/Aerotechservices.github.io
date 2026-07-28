document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Navigation Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- 2. Notification System ---
    const notificationContainer = document.getElementById('notification-container');

    function showNotification(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconClass = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
        let iconColor = type === 'success' ? '#00ff88' : '#00d9ff';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass} toast-icon" style="color: ${iconColor}"></i>
            <span>${message}</span>
        `;
        
        notificationContainer.appendChild(toast);

        // Trigger reflow to enable animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300); // wait for exit animation
        }, 4000);
    }

    // Show welcome notification on load
    setTimeout(() => {
        showNotification("Welcome to AeroTech Digital Services! 👋", "info");
    }, 1500);


    // --- 3. Sign Up Form Handling ---
    const registerForm = document.getElementById('registerForm');
    
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        const name = document.getElementById('fullname').value;
        const plan = document.getElementById('plan').options[document.getElementById('plan').selectedIndex].text;
        
        // In a real app, you would send this to a backend server here.
        // For this demo, we'll show a success notification.
        
        showNotification(`Success! ${name}, your account for the ${plan} has been created.`, "success");
        registerForm.reset();
    });


    // --- 4. Live Chat Widget ---
    const chatToggleBtn = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeChatBtn = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat');
    const chatBody = document.getElementById('chat-body');

    // Toggle Chat Window
    chatToggleBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
        if (!chatWindow.classList.contains('hidden')) {
            chatInput.focus();
        }
    });

    closeChatBtn.addEventListener('click', () => {
        chatWindow.classList.add('hidden');
    });

    // Handle Sending Messages
    function sendMessage() {
        const messageText = chatInput.value.trim();
        if (messageText === '') return;

        // Append User Message
        appendMessage(messageText, 'user-message');
        chatInput.value = '';

        // Simulate Support Agent Reply after a delay
        setTimeout(() => {
            const replies = [
                "Thanks for reaching out! A representative will connect with you shortly.",
                "That sounds like a great project. Could you provide a few more details?",
                "We can certainly help with that. Let me check our availability."
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            appendMessage(randomReply, 'system-message');
        }, 1000);
    }

    function appendMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${className}`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatBody.appendChild(messageDiv);
        
        // Auto-scroll to bottom
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // Send on button click
    sendChatBtn.addEventListener('click', sendMessage);

    // Send on 'Enter' key press
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // --- 5. Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // Close mobile menu if open
                navLinks.classList.remove('active');
                
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
