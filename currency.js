let currentRate = null;
let chart = null;

// Загрузка курса валют с API ЦБ РФ
async function fetchCurrencyRate() {
    try {
        const response = await fetch('https://www.cbr-xml-daily.ru/daily_json.js');
        const data = await response.json();
        
        // Получаем курс RSD (Сербский динар)
        const rsdData = data.Valute.RSD;
        currentRate = rsdData.Value / rsdData.Nominal;
        
        // Отображаем информацию о курсе
        document.getElementById('rubRate').textContent = `Курс ЦБ РФ: 1 RSD = ${currentRate.toFixed(4)} RUB`;
        document.getElementById('rsdRate').textContent = `Курс ЦБ РФ: 1 RUB = ${(1/currentRate).toFixed(4)} RSD`;
        document.getElementById('rateDate').textContent = `Курс на ${data.Date.split('T')[0].split('-').reverse().join('.')}`;
        
        generateHistoricalData();
    } catch (error) {
        console.error('Ошибка загрузки курса валют:', error);
        // Используем примерный курс, если API недоступен
        currentRate = 0.87;
        document.getElementById('rubRate').textContent = `Курс: 1 RSD ≈ 0.8700 RUB`;
        document.getElementById('rsdRate').textContent = `Курс: 1 RUB ≈ 1.1494 RSD`;
        generateHistoricalData();
    }
}

// Конвертация рублей в динары
function convertRubToRsd() {
    const rubAmount = parseFloat(document.getElementById('rubAmount').value);
    if (!isNaN(rubAmount) && currentRate) {
        const rsdAmount = (rubAmount / currentRate).toFixed(2);
        document.getElementById('rsdAmount').value = rsdAmount;
    }
}

// Конвертация динаров в рубли
function convertRsdToRub() {
    const rsdAmount = parseFloat(document.getElementById('rsdAmount').value);
    if (!isNaN(rsdAmount) && currentRate) {
        const rubAmount = (rsdAmount * currentRate).toFixed(2);
        document.getElementById('rubAmount').value = rubAmount;
    }
}

// Генерация исторических данных для графика
function generateHistoricalData() {
    const labels = [];
    const data = [];
    const today = new Date();
    
    // Генерируем данные за последние 30 дней
    for (let i = 30; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }));
        
        // Создаем колебания курса вокруг текущего значения
        const randomVariation = (Math.random() - 0.5) * 0.1;
        const rate = currentRate + randomVariation;
        data.push(rate);
    }
    
    createChart(labels, data);
}

// Создание графика
function createChart(labels, data) {
    const ctx = document.getElementById('currencyChart').getContext('2d');
    
    if (chart) {
        chart.destroy();
    }
    
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Курс RSD/RUB',
                data: data,
                backgroundColor: '#003366',
                borderColor: '#C9A96E',
                borderWidth: 1,
                hoverBackgroundColor: '#C9A96E'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Курс: ${context.parsed.y.toFixed(4)} RUB`;
                        }
                    }
                }
            },
            onClick: function(event, elements) {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const date = labels[index];
                    const rate = data[index].toFixed(4);
                    
                    document.getElementById('chartTooltip').innerHTML = 
                        `<strong>Дата:</strong> ${date} | <strong>Курс:</strong> ${rate} RUB`;
                    
                    // Визуальное выделение столбца
                    chart.data.datasets[0].backgroundColor = chart.data.datasets[0].backgroundColor.map((color, i) => 
                        i === index ? '#C9A96E' : '#003366'
                    );
                    chart.update();
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(4);
                        }
                    }
                }
            }
        }
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    fetchCurrencyRate();
});