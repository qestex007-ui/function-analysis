function checkRadio(radioGroup, rightIndex) {
    var i;
    for (i = 0; i < radioGroup.length; i++) {
        if (radioGroup[i].checked) {
            if (radioGroup[i].value == rightIndex) {
                return 1;
            }
        }
    }
    return 0;
}

function checkTest(obj) {
    var score = 0;
    var report = "";

    if (checkRadio(obj.q1, 0) == 1) {
        score++;
        report += "1. Верно.\n";
    } else {
        report += "1. Неверно. Подкоренное выражение требует x <= 5/2, а знаменатель требует x != 1.\n";
    }

    if (checkRadio(obj.q2, 1) == 1) {
        score++;
        report += "2. Верно.\n";
    } else {
        report += "2. Неверно. Для нечётной функции f(-x) = -f(x), график симметричен относительно начала координат.\n";
    }

    if (checkRadio(obj.q3, 0) == 1) {
        score++;
        report += "3. Верно.\n";
    } else {
        report += "3. Неверно. После деления: (3 - x^2)/(x + 2) = -x + 2 - 1/(x + 2).\n";
    }

    if (checkRadio(obj.q4, 0) == 1) {
        score++;
        report += "4. Верно.\n";
    } else {
        report += "4. Неверно. Производная меняет знак с «плюс» на «минус» при x = -1.\n";
    }

    if (checkRadio(obj.q5, 0) == 1) {
        score++;
        report += "5. Верно.\n";
    } else {
        report += "5. Неверно. Знаменатель обращается в ноль при x = -3.\n";
    }

    if (checkRadio(obj.q6, 2) == 1) {
        score++;
        report += "6. Верно.\n";
    } else {
        report += "6. Неверно. В точке перегиба меняется направление выпуклости, то есть знак второй производной.\n";
    }

    if (checkRadio(obj.q7, 1) == 1) {
        score++;
        report += "7. Верно.\n";
    } else {
        report += "7. Неверно. Для y = sin(x) период равен 2*pi.\n";
    }

    if (checkRadio(obj.q8, 1) == 1) {
        score++;
        report += "8. Верно.\n";
    } else {
        report += "8. Неверно. Отрицательная первая производная означает убывание функции.\n";
    }

    if (checkRadio(obj.q9, 2) == 1) {
        score++;
        report += "9. Верно.\n";
    } else {
        report += "9. Неверно. Наибольшее значение левой ветви равно 2, а наименьшее значение правой ветви равно 6.\n";
    }

    if (checkRadio(obj.q10, 1) == 1) {
        score++;
        report += "10. Верно.\n";
    } else {
        report += "10. Неверно. Точка перегиба должна принадлежать графику, а x = -2 не входит в область определения.\n";
    }

    obj.res.value = score + " из 10";
    obj.details.value = report;
    alert("Ваш результат: " + score + " из 10");
}