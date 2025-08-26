// Login Function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (email === 'tryhackme@gmail.com' && password === 'Hack77') {
        window.location.href = 'index.html';
    } else {
        alert('كلمة المرور أو البريد الإلكتروني غير صحيح');
    }
}