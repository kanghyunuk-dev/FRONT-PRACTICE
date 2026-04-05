// 페이징 관련 함수들

let currentPage = 1;
let totalPages = 1;

// 페이징 버튼 생성
function createPaginationButton(page, isActive = false) {
    const button = document.createElement('button');
    button.textContent = page;
    button.className = 'page-btn';
    button.type = 'button';
    if (isActive) {
        button.classList.add('active');
    }
    button.addEventListener('click', async (event) => {
        event.preventDefault();
        currentPage = page;
        await loadPostsForPage(page);
        setTimeout(() => {
            const boardSection = document.querySelector('.board');
            const h2 = boardSection ? boardSection.querySelector('h2') : null;
            if (h2) {
                const scrollPosition = h2.offsetTop - 20; // 제목이 보이도록 약간 위로
                window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
            }
        }, 100);
    });
    return button;
}

// 페이징 표시
function displayPagination(totalItems, itemsPerPage) {
    const paginationContainer = document.getElementById('pagination');
    paginationContainer.innerHTML = '';

    totalPages = Math.ceil(totalItems / itemsPerPage);

    // 이전 버튼
    if (currentPage > 1) {
        const prevButton = document.createElement('button');
        prevButton.textContent = '이전';
        prevButton.className = 'page-btn';
        prevButton.type = 'button';
        prevButton.addEventListener('click', async (event) => {
            event.preventDefault();
            currentPage--;
            await loadPostsForPage(currentPage);
            setTimeout(() => {
                const boardSection = document.querySelector('.board');
                const h2 = boardSection ? boardSection.querySelector('h2') : null;
                if (h2) {
                    const scrollPosition = h2.offsetTop - 20;
                    window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
                }
            }, 100);
        });
        paginationContainer.appendChild(prevButton);
    }

    // 페이지 번호 버튼들 (간단하게 1-5까지만 표시)
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, startPage + 4);

    for (let i = startPage; i <= endPage; i++) {
        const button = createPaginationButton(i, i === currentPage);
        paginationContainer.appendChild(button);
    }

    // 다음 버튼
    if (currentPage < totalPages) {
        const nextButton = document.createElement('button');
        nextButton.textContent = '다음';
        nextButton.className = 'page-btn';
        nextButton.type = 'button';
        nextButton.addEventListener('click', async (event) => {
            event.preventDefault();
            currentPage++;
            await loadPostsForPage(currentPage);
            setTimeout(() => {
                const boardSection = document.querySelector('.board');
                const h2 = boardSection ? boardSection.querySelector('h2') : null;
                if (h2) {
                    const scrollPosition = h2.offsetTop - 20;
                    window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
                }
            }, 100);
        });
        paginationContainer.appendChild(nextButton);
    }
}

// 페이지별 게시물 로드 (외부에서 정의된 loadPostsForPage 함수와 연동)
function loadPostsForPage(page) {
    // 이 함수는 main.js에서 정의됨
    if (typeof window.loadPostsForPage === 'function') {
        window.loadPostsForPage(page);
    }
}

export { displayPagination };