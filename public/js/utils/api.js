// API 호출 관련 함수들

// 게시물 가져오기 (페이징 지원)
async function fetchPosts(page = 1, limit = 5) {
    try {
        const response = await fetch(`/api/posts?page=${page}&limit=${limit}`);
        if (!response.ok) {
            throw new Error('API 요청 실패');
        }
        const data = await response.json();
        return { posts: data.posts, totalCount: data.totalCount };
    } catch (error) {
        console.error('게시물 가져오기 오류:', error);
        return { posts: [], totalCount: 0 };
    }
}

// 공공데이터 예시: 한국 코로나 백신 센터 데이터 (무료 API)
// 주의: 실제 사용 시 API 키 필요할 수 있음. 여기서는 JSONPlaceholder로 대체.
async function fetchPublicData() {
    // 예시: 공공데이터 API (실제로는 API 키 추가)
    // const response = await fetch('https://api.odcloud.kr/api/15077586/v1/centers?page=1&perPage=10&serviceKey=YOUR_API_KEY');
    // return await response.json();

    // 대체: JSONPlaceholder로 시뮬레이션
    return await fetchPosts(1, 10);
}

export { fetchPosts, fetchPublicData };