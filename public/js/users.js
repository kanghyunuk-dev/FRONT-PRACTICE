const API_BASE_URL = 'http://localhost:3000';

const userList = document.getElementById('user-list');

async function loadUsers() {
    userList.innerHTML = '<p>회원 정보를 불러오는 중입니다...</p>';

    try {
        const response = await fetch('/api/users');
        const data = await response.json();
        console.log(data);

        if (!response.ok) {
            userList.innerHTML = `<p class="feedback-message error">${data.error || '회원 정보를 불러오지 못했습니다.'}</p>`;
            return;
        }

        if (data.users.length === 0) {
            userList.innerHTML = '<p>저장된 회원 정보가 없습니다.</p>';
            return;
        }

        const list = document.createElement('div');
        list.className = 'user-list';

        data.users.forEach(user => {
            const item = document.createElement('div');
            item.className = 'user-item';
            item.innerHTML = `
                <h3>${user.name}</h3>
                <p>이메일: ${user.email}</p>
                <p>회원ID: ${user.id}</p>
                <p>가입일: ${new Date(user.createdAt).toLocaleString()}</p>
            `;
            list.appendChild(item);
        });

        userList.innerHTML = '';
        userList.appendChild(list);
    } catch (error) {
        userList.innerHTML = '<p class="feedback-message error">서버와 연결할 수 없습니다.</p>';
        console.error('회원 목록 로드 오류:', error);
    }
}

loadUsers();