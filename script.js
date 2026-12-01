const quiz = document.getElementById('quiz');

if (quiz) {
    const questions = [
        {
            text: 'Найдите область определения функции \\(y=\\dfrac{\\sqrt{5-2x}}{x-1}\\).',
            answers: [
                '\\(( -\\infty; 1) \\cup (1; \\frac52]\\)',
                '\\(( -\\infty; \\frac52]\\)',
                '\\((1; \\frac52]\\)',
                '\\([1; \\frac52]\\)'
            ],
            correct: 0,
            explanation: 'Подкоренное выражение требует \\(x\\leq\\frac52\\), а знаменатель требует \\(x\\ne1\\).'
        },
        {
            text: 'Какое утверждение обязательно верно для нечётной функции?',
            answers: [
                'Её график симметричен относительно оси Oy.',
                'Её график симметричен относительно начала координат.',
                'Она имеет период.',
                'Она принимает только отрицательные значения.'
            ],
            correct: 1,
            explanation: 'Для нечётной функции \\(f(-x)=-f(x)\\), поэтому график симметричен относительно начала координат.'
        },
        {
            text: 'Для функции \\(y=\\dfrac{3-x^2}{x+2}\\) какая наклонная асимптота?',
            answers: ['\\(y=-x+2\\)', '\\(y=x+2\\)', '\\(y=-x-2\\)', '\\(y=2\\)'],
            correct: 0,
            explanation: 'После деления: \\(\\frac{3-x^2}{x+2}=-x+2-\\frac1{x+2}\\).'
        },
        {
            text: 'Пусть \\(f\\prime(x)=(x-2)(x+1)\\). В какой точке функция имеет локальный максимум?',
            answers: ['\\(x=-1\\)', '\\(x=0\\)', '\\(x=1\\)', '\\(x=2\\)'],
            correct: 0,
            explanation: 'Производная меняет знак с «плюс» на «минус» при \\(x=-1\\).'
        },
        {
            text: 'Укажите вертикальную асимптоту функции \\(y=\\dfrac{1}{x+3}\\).',
            answers: ['\\(x=-3\\)', '\\(x=3\\)', '\\(y=-3\\)', '\\(y=3\\)'],
            correct: 0,
            explanation: 'Знаменатель обращается в ноль при \\(x=-3\\).'
        },
        {
            text: 'Какое условие необходимо для точки перегиба \\(x_0\\), если вторая производная существует по обе стороны от неё?',
            answers: [
                '\\(f(x_0)=0\\).',
                '\\(f\\prime(x_0)=0\\).',
                'Вторая производная меняет знак при переходе через \\(x_0\\).',
                'Первая производная всегда положительна.'
            ],
            correct: 2,
            explanation: 'В точке перегиба меняется направление выпуклости, то есть знак второй производной.'
        },
        {
            text: 'Какая из функций является периодической?',
            answers: ['\\(y=x^2\\)', '\\(y=\\sin x\\)', '\\(y=\\frac1x\\)', '\\(y=x^3-3x\\)'],
            correct: 1,
            explanation: 'Для \\(y=\\sin x\\) период равен \\(2\\pi\\).'
        },
        {
            text: 'Если \\(f\\prime(x)<0\\) на интервале \\((-4;2)\\), как ведёт себя функция на этом интервале?',
            answers: ['Возрастает.', 'Убывает.', 'Имеет максимум в каждой точке.', 'Периодична.'],
            correct: 1,
            explanation: 'Отрицательная первая производная означает убывание функции.'
        },
        {
            text: 'Какова область значений функции \\(y=\\dfrac{3-x^2}{x+2}\\)?',
            answers: [
                '\\(( -\\infty;+\\infty)\\)',
                '\\([2;6]\\)',
                '\\(( -\\infty;2]\\cup[6;+\\infty)\\)',
                '\\(( -\\infty;-2)\\cup(-2;+\\infty)\\)'
            ],
            correct: 2,
            explanation: 'Наибольшее значение левой ветви равно \\(2\\), а наименьшее значение правой ветви равно \\(6\\).'
        },
        {
            text: 'Почему точка \\(x=-2\\) не является точкой перегиба функции \\(y=\\dfrac{3-x^2}{x+2}\\), хотя знак второй производной около неё меняется?',
            answers: [
                'Вторая производная не равна нулю.',
                'Функция не определена при \\(x=-2\\).',
                'В этой точке функция имеет максимум.',
                'График пересекает ось Ox.'
            ],
            correct: 1,
            explanation: 'Точка перегиба должна принадлежать графику функции, а \\(x=-2\\) не входит в область определения.'
        }
    ];

    questions.forEach(function (question, questionIndex) {
        const block = document.createElement('fieldset');
        const title = document.createElement('legend');
        title.textContent = (questionIndex + 1) + '. ' + question.text;
        block.appendChild(title);

        question.answers.forEach(function (answer, answerIndex) {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'question' + questionIndex;
            input.value = answerIndex;
            label.appendChild(input);
            label.appendChild(document.createTextNode(' ' + answer));
            block.appendChild(label);
            block.appendChild(document.createElement('br'));
        });

        quiz.appendChild(block);
    });

    if (window.MathJax) {
        window.MathJax.typesetPromise([quiz]);
    }

    document.getElementById('checkTest').addEventListener('click', function () {
        let score = 0;
        const answers = document.getElementById('answers');
        answers.innerHTML = '';

        questions.forEach(function (question, questionIndex) {
            const selected = document.querySelector('input[name="question' + questionIndex + '"]:checked');
            const line = document.createElement('p');

            if (selected && Number(selected.value) === question.correct) {
                score++;
                line.textContent = (questionIndex + 1) + '. Верно.';
            } else {
                line.innerHTML = (questionIndex + 1) + '. Неверно. ' + question.explanation;
            }

            answers.appendChild(line);
        });

        document.getElementById('score').textContent = 'Результат: ' + score + ' из ' + questions.length + '.';

        if (window.MathJax) {
            window.MathJax.typesetPromise([answers]);
        }
    });
}
