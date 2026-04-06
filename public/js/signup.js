const form = document.getElementById('signup-form');
const feedback = document.getElementById('feedback');


const passwordInput = document.getElementById('password');
passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    const regex = /(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}/;

    if (!regex.test(value)) {
        passwordInput.setCustomValidity('영문자+숫자 포함 8자 이상');
    } else {
        passwordInput.setCustomValidity('');
    }
});
form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.textContent = '';
    feedback.className = 'feedback-message';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;


    if (password !== confirmPassword) {
        feedback.textContent = '비밀번호가 일치하지 않습니다.';
        feedback.classList.add('error');
        return;
    }

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            feedback.textContent = data.error || '회원가입 중 오류가 발생했습니다.';
            feedback.classList.add('error');
            return;
        }

        feedback.textContent = data.message;
        feedback.classList.add('success');
        form.reset();

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        feedback.textContent = '서버에 연결할 수 없습니다. 나중에 다시 시도하세요.';
        feedback.classList.add('error');
        console.error('회원가입 요청 오류:', error);
    }
});