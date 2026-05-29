// Функция для показа/скрытия полного текста новости
function toggleNews(button) {
    const card = button.parentElement;
    const fullNews = card.querySelector('.news-full');
    const preview = card.querySelector('.news-preview');
    
    if (fullNews.style.display === 'none' || !fullNews.style.display) {
        fullNews.style.display = 'block';
        preview.style.display = 'none';
        button.textContent = 'Скрыть';
    } else {
        fullNews.style.display = 'none';
        preview.style.display = 'block';
        button.textContent = 'Показать полностью';
    }
}

// Плавная прокрутка для кнопки "наверх"
document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.querySelector('.back-to-top a');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Подсветка активной страницы в меню
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        }
    });
});