// // script 모듈화 전 파일 (dead code)

// // Swiper 초기화
// const swiper = new Swiper('.swiper-container', {
//     // Optional parameters
//     direction: 'horizontal',
//     loop: true,

//     // If we need pagination
//     pagination: {
//         el: '.swiper-pagination',
//     },

//     // Navigation arrows
//     navigation: {
//         nextEl: '.swiper-button-next',
//         prevEl: '.swiper-button-prev',
//     },

//     // And if we need scrollbar
//     scrollbar: {
//         el: '.swiper-scrollbar',
//     },
// });

// // 게시물 데이터 (예시)
// const posts = [
//     { title: '첫 번째 게시물', content: '이것은 첫 번째 게시물의 내용입니다.' },
//     { title: '두 번째 게시물', content: '이것은 두 번째 게시물의 내용입니다.' },
//     { title: '세 번째 게시물', content: '이것은 세 번째 게시물의 내용입니다.' },
//     { title: '네 번째 게시물', content: '이것은 네 번째 게시물의 내용입니다.' },
//     { title: '다섯 번째 게시물', content: '이것은 다섯 번째 게시물의 내용입니다.' },
//     { title: '여섯 번째 게시물', content: '이것은 여섯 번째 게시물의 내용입니다.' },
//     { title: '일곱 번째 게시물', content: '이것은 일곱 번째 게시물의 내용입니다.' },
//     { title: '여덟 번째 게시물', content: '이것은 여덟 번째 게시물의 내용입니다.' },
//     { title: '아홉 번째 게시물', content: '이것은 아홉 번째 게시물의 내용입니다.' },
//     { title: '열 번째 게시물', content: '이것은 열 번째 게시물의 내용입니다.' },
//     { title: '열한 번째 게시물', content: '이것은 열한 번째 게시물의 내용입니다.' },
//     { title: '열두 번째 게시물', content: '이것은 열두 번째 게시물의 내용입니다.' },
//     { title: '열세 번째 게시물', content: '이것은 열세 번째 게시물의 내용입니다.' },
//     { title: '열네 번째 게시물', content: '이것은 열네 번째 게시물의 내용입니다.' },
//     { title: '열다섯 번째 게시물', content: '이것은 열다섯 번째 게시물의 내용입니다.' },
//     { title: '열여섯 번째 게시물', content: '이것은 열여섯 번째 게시물의 내용입니다.' },
//     { title: '열일곱 번째 게시물', content: '이것은 열일곱 번째 게시물의 내용입니다.' },
//     { title: '열여덟 번째 게시물', content: '이것은 열여덟 번째 게시물의 내용입니다.' },
//     { title: '열아홉 번째 게시물', content: '이것은 열아홉 번째 게시물의 내용입니다.' },
//     { title: '스무 번째 게시물', content: '이것은 스무 번째 게시물의 내용입니다.' },
// ];

// // 페이징 변수
// let currentPage = 1;
// const postsPerPage = 5;

// // 게시물 표시 함수
// function displayPosts(page = 1) {
//     const container = document.getElementById('posts-container');
//     container.innerHTML = ''; // 기존 내용 지우기

//     const start = (page - 1) * postsPerPage;
//     const end = start + postsPerPage;
//     const paginatedPosts = posts.slice(start, end);

//     paginatedPosts.forEach(post => {
//         const postElement = document.createElement('div');
//         postElement.className = 'post';
//         postElement.innerHTML = `
//             <h3>${post.title}</h3>
//             <p>${post.content}</p>
//         `;
//         container.appendChild(postElement);
//     });

//     displayPagination();
// }

// // 페이징 버튼 표시 함수
// function displayPagination() {
//     const paginationContainer = document.getElementById('pagination');
//     paginationContainer.innerHTML = '';

//     const totalPages = Math.ceil(posts.length / postsPerPage);

//     for (let i = 1; i <= totalPages; i++) {
//         const button = document.createElement('button');
//         button.textContent = i;
//         button.className = 'page-btn';
//         if (i === currentPage) {
//             button.classList.add('active');
//         }
//         button.addEventListener('click', () => {
//             currentPage = i;
//             displayPosts(currentPage);
//         });
//         paginationContainer.appendChild(button);
//     }
// }

// // 페이지 로드 시 게시물 표시
// document.addEventListener('DOMContentLoaded', displayPosts);