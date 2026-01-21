// Обработка формы выбора фильма
const movieForm = document.getElementById('movieForm');
const formMessage = document.getElementById('formMessage');
const ratingSlider = document.getElementById('movieRating');
const ratingValue = document.getElementById('ratingValue');

// Обновление значения рейтинга при перемещении слайдера
ratingSlider.addEventListener('input', function() {
    ratingValue.textContent = this.value;
});

// Обработка отправки формы
movieForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Получаем значения формы
    const userName = document.getElementById('userName').value;
    const favoriteMovie = document.getElementById('favoriteMovie').value;
    const movieGenre = document.getElementById('movieGenre').value;
    const movieRating = document.getElementById('movieRating').value;
    const movieReview = document.getElementById('movieReview').value;
    
    // Валидация формы
    if (!userName || !favoriteMovie || !movieGenre || !movieReview) {
        showMessage('Пожалуйста, заполните все поля формы.', 'error');
        return;
    }
    
    // Получаем название жанра
    const genreName = getGenreName(movieGenre);
    
    // Имитация отправки формы
    const successMessage = `Спасибо, ${userName}! Ваш выбор "${favoriteMovie}" (${genreName}) с оценкой ${movieRating}/10 сохранен.`;
    showMessage(successMessage, 'success');
    
    // Сброс формы (кроме рейтинга)
    movieForm.reset();
    ratingValue.textContent = '5';
    ratingSlider.value = '5';
});

function getGenreName(genreValue) {
    const genres = {
        'action': 'Боевик',
        'comedy': 'Комедия',
        'drama': 'Драма',
        'fantasy': 'Фэнтези',
        'sci-fi': 'Фантастика',
        'horror': 'Ужасы',
        'other': 'Другой жанр'
    };
    return genres[genreValue] || 'Неизвестный жанр';
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `message ${type}`;
    formMessage.style.display = 'block';
    
    // Скрыть сообщение через 6 секунд
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 6000);
}

// Логика счетчика просмотренных фильмов
let moviesWatched = 0;
const counterValue = document.getElementById('counterValue');
const monthlyTotal = document.getElementById('monthlyTotal');
const weeklyAverage = document.getElementById('weeklyAverage');
const dailyAverage = document.getElementById('dailyAverage');

// Функция обновления счетчика и статистики
function updateCounter() {
    counterValue.textContent = moviesWatched;
    monthlyTotal.textContent = moviesWatched;
    
    // Рассчитываем средние значения
    const weeklyAvg = (moviesWatched / 4.3).toFixed(1); // 4.3 недели в месяце
    const dailyAvg = (moviesWatched / 30).toFixed(1); // примерно 30 дней в месяце
    
    weeklyAverage.textContent = weeklyAvg;
    dailyAverage.textContent = dailyAvg;
    
    // Изменение цвета в зависимости от количества просмотренных фильмов
    if (moviesWatched >= 20) {
        counterValue.style.color = '#2ecc71'; // Зеленый
        counterValue.style.textShadow = '0 0 15px rgba(46, 204, 113, 0.7)';
    } else if (moviesWatched >= 10) {
        counterValue.style.color = '#f1c40f'; // Желтый
        counterValue.style.textShadow = '0 0 12px rgba(241, 196, 15, 0.7)';
    } else if (moviesWatched >= 5) {
        counterValue.style.color = '#e67e22'; // Оранжевый
        counterValue.style.textShadow = '0 0 10px rgba(230, 126, 34, 0.7)';
    } else {
        counterValue.style.color = '#ffd700'; // Золотой
        counterValue.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
    }
}

// Обработчики кнопок счетчика
document.getElementById('incrementBtn').addEventListener('click', () => {
    moviesWatched++;
    updateCounter();
    animateCounterChange('increment');
});

document.getElementById('decrementBtn').addEventListener('click', () => {
    if (moviesWatched > 0) {
        moviesWatched--;
        updateCounter();
        animateCounterChange('decrement');
    }
});

document.getElementById('resetBtn').addEventListener('click', () => {
    moviesWatched = 0;
    updateCounter();
    animateCounterChange('reset');
});

document.getElementById('addFiveBtn').addEventListener('click', () => {
    moviesWatched += 5;
    updateCounter();
    animateCounterChange('addFive');
});

// Анимация изменения счетчика
function animateCounterChange(type) {
    const counter = document.getElementById('counterValue');
    counter.style.transform = 'scale(1.2)';
    
    // Добавляем разные цвета для разных типов изменений
    if (type === 'increment' || type === 'addFive') {
        counter.style.color = '#2ecc71';
    } else if (type === 'decrement') {
        counter.style.color = '#e74c3c';
    } else if (type === 'reset') {
        counter.style.color = '#3498db';
    }
    
    setTimeout(() => {
        counter.style.transform = 'scale(1)';
        updateCounter(); // Восстанавливаем нормальный цвет
    }, 300);
}

// Инициализация счетчика
updateCounter();

// Анимация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Анимация появления секций
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            section.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 300 + (index * 250));
    });
    
    // Анимация карточек с задержкой
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        }, 500 + (index * 100));
    });
    
    // Эффект мигания заголовка
    const title = document.querySelector('h1');
    setInterval(() => {
        title.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.5)';
        setTimeout(() => {
            title.style.textShadow = '2px 2px 8px rgba(255, 215, 0, 0.7)';
        }, 500);
    }, 3000);
});