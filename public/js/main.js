// 메인 초기화 파일
import { fetchPosts } from './utils/api.js';
import { displayPosts, showLoading, showError } from './components/posts.js';
import { displayPagination } from './components/pagination.js';

const POSTS_PER_PAGE = 30;

// 페이지별 게시물 로드 함수
async function loadPostsForPage(page = 1) {
    showLoading();
    try {
        const { posts, totalCount } = await fetchPosts(page, POSTS_PER_PAGE);
        displayPosts(posts);
        displayPagination(totalCount, POSTS_PER_PAGE);
    } catch (error) {
        showError('게시물을 불러올 수 없습니다.');
    }
}

// 전역 함수로 등록 (pagination.js에서 사용)
window.loadPostsForPage = loadPostsForPage;

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    // Swiper 초기화
    const swiper = new Swiper('.swiper-container', {
        loop: true,
        slidesPerView: 1,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    loadPostsForPage(1);
});