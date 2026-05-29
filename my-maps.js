// <!-- Подключаем JS API Яндекс.Карт 3.0 -->
// Ждем полной загрузки API Яндекса перед инициализацией карты
ymaps3.ready.then(initMap);

async function initMap() {
// Импортируем необходимые модули из пространства ymaps3
const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer } = ymaps3;
                                // Модуль для работы со стандартными маркерами (метками)
                                const { YMapDefaultMarker } = await ymaps3.import('@yandex/ymaps3-markers@0.0.1');

                                // 1. Создаем объект карты
                                const map = new YMap(
                                    document.getElementById('map-container'), // ID контейнера в HTML
                                    {
                                        location: {
                                            center: [37.617635, 55.755817], // Координаты центра [Долгота, Широта] (в примере: Москва)
                                            zoom: 12 // Уровень масштабирования (от 0 до 21)
                                        }
                                    }
                                );

                                // 2. Добавляем слой подложки (саму карту: дороги, дома, названия городов)
                                map.addChild(new YMapDefaultSchemeLayer());

                                // 3. Добавляем слой для отображения геообъектов (маркеров, линий)
                                map.addChild(new YMapDefaultFeaturesLayer());

                                // 4. Создаем и добавляем кастомную метку (маркер) на карту
                                const marker = new YMapDefaultMarker({
                                    coordinates: [37.617635, 55.755817], // Координаты метки [Долгота, Широта]
                                    title: 'Главный офис',
                                    subtitle: 'Часы работы: 09:00 - 18:00',
                                    color: '#3182ce' // Синий цвет маркера
                                });

                                map.addChild(marker);
                            }
