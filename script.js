// Функция проверки теста (вызывается по событию onClick на кнопке "Проверить")
function checkQuiz() {
    var score = 0; // счётчик правильных ответов
    var text = ''; // строка с HTML-разметкой результата

    // Цикл по всем 5 вопросам теста
    for (var i = 1; i <= 5; i++) {
        // Получаем правильную радиокнопку вопроса по её уникальному id (q1_ok .. q5_ok)
        var answer = document.getElementById('q' + i + '_ok');

        // Если правильный вариант отмечен, увеличиваем счётчик и выводим "Верно" с классом correct
        if (answer.checked) {
            score++;
            text += '<p class="correct">' + i + '. Верно</p>';
        } else {
            text += '<p class="wrong">' + i + '. Неверно</p>';
        }
    }

    // Записываем итоговый балл и список ответов в элементы страницы по их id
    document.getElementById('score').innerHTML = 'Результат: ' + score + ' из 5';
    document.getElementById('answers').innerHTML = text;
}

// Функция очистки результатов теста (вызывается по событию onReset у формы)
function clearQuizResult() {
    document.getElementById('score').innerHTML = '';
    document.getElementById('answers').innerHTML = '';
}

// Функция показа подписи при наведении мыши на график (событие onMouseOver)
function showImgHint(text) {
    document.getElementById('imgHint').innerHTML = text;
}

// Функция скрытия подписи при уходе курсора с графика (событие onMouseOut)
function clearImgHint() {
    document.getElementById('imgHint').innerHTML = '';
}
