const form = document.getElementById('login-form');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.textContent = '';
    feedback.className = 'feedback-message';

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            feedback.textContent = data.error || '로그인 중 오류가 발생했습니다.';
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
        console.error('로그인 요청 오류:', error);
    }
});