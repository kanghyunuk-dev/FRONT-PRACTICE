// 게시물 표시 관련 함수들

// 게시물 요소 생성
function createPostElement(post) {
    const postElement = document.createElement('div');
    postElement.className = 'post';
    postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body || post.content}</p>
    `;
    return postElement;
}

// 게시물 목록 표시
function displayPosts(posts) {
    const container = document.getElementById('posts-container');
    container.innerHTML = ''; // 기존 내용 지우기

    if (posts.length === 0) {
        container.innerHTML = '<p>게시물이 없습니다.</p>';
        return;
    }

    posts.forEach(post => {
        const postElement = createPostElement(post);
        container.appendChild(postElement);
    });
}

// 로딩 표시
function showLoading() {
    const container = document.getElementById('posts-container');
    container.innerHTML = '<p>로딩 중...</p>';
}

// 에러 표시
function showError(message) {
    const container = document.getElementById('posts-container');
    container.innerHTML = `<p style="color: red;">오류: ${message}</p>`;
}

export { displayPosts, showLoading, showError };