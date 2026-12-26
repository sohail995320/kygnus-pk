// Contact Form Handler
function handleSubmit() {
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name) {
        alert('請輸入您的姓名');
        document.getElementById('name').focus();
        return;
    }
    
    if (!email) {
        alert('請輸入您的電子郵件');
        document.getElementById('email').focus();
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('請輸入有效的電子郵件地址');document.getElementById('email').focus();
return;
}
if (!subject) {
    alert('請選擇主旨');
    document.getElementById('subject').focus();
    return;
}

if (!message) {
    alert('請輸入訊息內容');
    document.getElementById('message').focus();
    return;
}

// In a real application, you would send this data to a server
// For now, we'll just show a success message

// Hide form
document.getElementById('contactForm').style.display = 'none';

// Show success message
document.getElementById('successMessage').style.display = 'block';

// Optional: Log form data to console (for development)
console.log('Form Data:', {
    name: name,
    email: email,
    phone: phone,
    subject: subject,
    message: message
});

// Optional: Reset form after 3 seconds
setTimeout(() => {
    document.getElementById('contactForm').style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('contactForm').reset();
}, 3000);
}
// Allow Enter key to submit only on input fields (not textarea)
document.querySelectorAll('#contactForm input').forEach(input => {
input.addEventListener('keypress', function(e) {
if (e.key === 'Enter') {
e.preventDefault();
handleSubmit();
}
});
});