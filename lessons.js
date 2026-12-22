/* SWALLOW curriculum — 24 lessons, localized in Uzbek, English and Russian. */
(() => {
  const T = (uz, en, ru) => ({ uz, en, ru });
  const MC = (prompt, code, options, answer, output, explanation) => ({
    type: 'mcq', prompt: T(...prompt), code,
    options: { uz: options[0], en: options[1], ru: options[2] },
    answer, previewOutput: T(...output), explanation: T(...explanation)
  });
  const BUILD = (prompt, tokens, order, output, explanation) => ({
    type: 'build', prompt: T(...prompt), tokens, answerOrder: order,
    previewCode: order.map((i) => tokens[i]).join(''),
    previewOutput: T(...output), explanation: T(...explanation)
  });
  const FIX = (prompt, code, answer, output, explanation) => ({
    type: 'fix', prompt: T(...prompt), code, answer,
    previewOutput: T(...output), explanation: T(...explanation)
  });
  const THEORY = (mental, code, annotations, pitfalls, syntax, exampleCode, exampleOutput) => ({
    mental: T(...mental), code,
    annotations: annotations.map((x) => T(...x)),
    pitfalls: pitfalls.map((x) => T(...x)),
    syntax: T(...syntax), exampleCode,
    exampleOutput: T(...exampleOutput)
  });
  const L = (id, unit, title, desc, theory, questions) => ({
    id, unit, title: T(...title), desc: T(...desc), theory, questions
  });

  window.SWALLOW_LESSONS = [
    L(1, 1,
      ['print() va izohlar', 'print() and comments', 'print() и комментарии'],
      ['Matn va natijani ekranga chiqarish', 'Display text and results', 'Вывод текста и результатов'],
      THEORY(
        ['print() — Python’ning ekranga xabar chiqaruvchi ovozi. Qavs ichidagi qiymat hisoblanadi yoki matn sifatida ko‘rsatiladi.', 'print() is Python’s way to show a message. The value inside the parentheses is evaluated and displayed.', 'print() — способ Python показать сообщение. Значение в скобках вычисляется и выводится.'],
        'print("Salom, Python!")\n# Bu qator izoh',
        [
          ['print() chaqiruvi ekranga natija chiqaradi.', 'The print() call displays the result.', 'Вызов print() выводит результат.'],
          ['Qo‘shtirnoq ichidagi belgilar matn (str) hisoblanadi.', 'Characters inside quotes form a string (str).', 'Символы в кавычках образуют строку (str).'],
          ['# dan keyingi qism izoh bo‘lib, bajarilmaydi.', 'Text after # is a comment and is not executed.', 'Текст после # — комментарий, он не выполняется.']
        ],
        [
          ['Ochilgan qavsni ) bilan yoping.', 'Close every opening parenthesis with ).', 'Закрывайте каждую открывающую скобку символом ).'],
          ['Matnni qo‘shtirnoq yoki apostrof ichiga oling.', 'Put text inside quotes.', 'Заключайте текст в кавычки.']
        ],
        ['print(qiymat) — qiymatni konsolga chiqaradi.', 'print(value) displays a value in the console.', 'print(значение) выводит значение в консоль.'],
        'print(2 + 3)\nprint("SWALLOW")',
        ['5\nSWALLOW', '5\nSWALLOW', '5\nSWALLOW']
      ),
      [
        MC(['print(2 + 3) natijasi nima?', 'What does print(2 + 3) display?', 'Что выведет print(2 + 3)?'], 'print(2 + 3)', [['23', '5', '2 + 3'], ['23', '5', '2 + 3'], ['23', '5', '2 + 3']], 1, ['5', '5', '5'], ['print() ichidagi 2 + 3 avval hisoblanadi, so‘ng 5 chiqariladi.', 'Python evaluates 2 + 3 first, then print() displays 5.', 'Сначала Python вычисляет 2 + 3, затем print() выводит 5.']),
        MC(['Python izohi qaysi belgi bilan boshlanadi?', 'Which symbol starts a Python comment?', 'Какой символ начинает комментарий Python?'], '# izoh\nprint("Hi")', [['#', '//', '/*'], ['#', '//', '/*'], ['#', '//', '/*']], 0, ['Hi', 'Hi', 'Hi'], ['# dan keyingi matn bajarilmaydi.', 'Text after # is not executed.', 'Текст после # не выполняется.']),
        MC(['Qaysi yozuv matnni chiqaradi?', 'Which line displays text?', 'Какая строка выводит текст?'], '', [['print("Salom")', 'show("Salom")', 'echo "Salom"'], ['print("Hello")', 'show("Hello")', 'echo "Hello"'], ['print("Привет")', 'show("Привет")', 'echo "Привет"']], 0, ['Salom', 'Hello', 'Привет'], ['Python ekranga chiqarish uchun print() funksiyasidan foydalanadi.', 'Python uses print() to display information.', 'Python использует print() для вывода информации.']),
        BUILD(['“Python” so‘zini chiqaradigan kodni yig‘ing.', 'Assemble code that displays “Python”.', 'Соберите код, который выводит слово «Python».'], ['print(', '"Python"', ')', 'input('], [0, 1, 2], ['Python', 'Python', 'Python'], ['print() qavs ichidagi matnni chiqaradi.', 'print() displays the text inside its parentheses.', 'print() выводит текст внутри скобок.']),
        BUILD(['7 × 3 natijasini chiqarish kodini yig‘ing.', 'Assemble code that displays 7 × 3.', 'Соберите код для вывода результата 7 × 3.'], ['print(', '7', '*', '3', ')', '+'], [0, 1, 2, 3, 4], ['21', '21', '21'], ['Ko‘paytirish * bilan yoziladi va natija print() orqali chiqadi.', 'Multiplication uses * and print() displays the result.', 'Умножение записывается через *, а результат выводится print().']),
        BUILD(['Izoh satrini “# dars” ko‘rinishida yig‘ing.', 'Assemble a comment line that reads “# lesson”.', 'Соберите строку комментария «# урок».'], ['# ', 'dars', 'print', 'lesson'], [0, 1], ['Izoh', 'Comment', 'Комментарий'], ['# belgisi satrni izohga aylantiradi.', 'The # symbol turns the rest of the line into a comment.', 'Символ # превращает остаток строки в комментарий.']),
        FIX(['Yopilmagan qavsni tuzating.', 'Fix the missing closing parenthesis.', 'Исправьте незакрытую скобку.'], 'print("Salom"', 'print("Salom")', ['Salom', 'Salom', 'Привет'], ['Har bir ochilgan qavs yopilishi kerak.', 'Every opening parenthesis must be closed.', 'Каждую открывающую скобку нужно закрыть.']),
        FIX(['Matn qo‘shtirnoqqa olinmagan. Tuzating.', 'The text is missing quotes. Fix it.', 'Текст записан без кавычек. Исправьте.'], 'print(Salom)', 'print("Salom")', ['Salom', 'Salom', 'Привет'], ['Salom matn bo‘lgani uchun qo‘shtirnoq ichida yoziladi.', 'Salom is text, so it must be enclosed in quotes.', 'Salom — это текст, поэтому его нужно заключить в кавычки.'])
      ]
    ),

    L(2, 1,
      ['O‘zgaruvchilar', 'Variables', 'Переменные'],
      ['Qiymatlarni nom orqali saqlash', 'Store values under names', 'Хранение значений под именами'],
      THEORY(
        ['O‘zgaruvchi — qiymatga berilgan nom. Uni yorliqli quti kabi tasavvur qiling: nom orqali ichidagi qiymatni topasiz yoki yangilaysiz.', 'A variable is a name for a value. Think of it as a labeled box: use its name to read or update what it stores.', 'Переменная — это имя значения. Представьте подписанную коробку: по имени можно прочитать или изменить её содержимое.'],
        'ism = "Anvar"\nyosh = 16\nyosh = yosh + 1',
        [
          ['ism nomli o‘zgaruvchiga matn biriktiriladi.', 'The string is assigned to a variable named ism.', 'Строка присваивается переменной ism.'],
          ['yosh nomi 16 qiymatini saqlaydi.', 'The variable yosh stores the value 16.', 'Переменная yosh хранит значение 16.'],
          ['Keyingi qatorda qiymat 1 taga oshiriladi.', 'The next line increases the value by 1.', 'В следующей строке значение увеличивается на 1.']
        ],
        [
          ['O‘zgaruvchi nomi raqam bilan boshlanmaydi.', 'A variable name cannot start with a digit.', 'Имя переменной не может начинаться с цифры.'],
          ['Qiymat berish =, tenglikni tekshirish esa == bilan yoziladi.', 'Use = for assignment and == for equality comparison.', 'Для присваивания используйте =, для сравнения — ==.']
        ],
        ['nom = qiymat — o‘zgaruvchiga qiymat biriktirish.', 'name = value assigns a value to a variable.', 'имя = значение присваивает значение переменной.'],
        'shahar = "Namangan"\nyil = 2026\nprint(shahar, yil)',
        ['Namangan 2026', 'Namangan 2026', 'Namangan 2026']
      ),
      [
        MC(['Qiymat biriktirish uchun qaysi belgi ishlatiladi?', 'Which symbol assigns a value?', 'Какой символ используется для присваивания?'], 'x = 12', [['=', '==', ':='], ['=', '==', ':='], ['=', '==', ':=']], 0, ['12', '12', '12'], ['Bitta = qiymatni o‘zgaruvchiga biriktiradi.', 'A single = assigns a value to a variable.', 'Один знак = присваивает значение переменной.']),
        MC(['Koddan keyin x ning qiymati qancha?', 'What is the value of x after this code?', 'Чему равно x после выполнения кода?'], 'x = 4\nx = x + 3', [['4', '7', '43'], ['4', '7', '43'], ['4', '7', '43']], 1, ['7', '7', '7'], ['x ning eski qiymati 4, unga 3 qo‘shilsa 7 bo‘ladi.', 'The old value is 4; adding 3 gives 7.', 'Старое значение равно 4; прибавляем 3 и получаем 7.']),
        MC(['Qaysi nom Python qoidalariga mos?', 'Which name follows Python naming rules?', 'Какое имя соответствует правилам Python?'], '', [['2son', 'son_2', 'son-2'], ['2value', 'value_2', 'value-2'], ['2число', 'число_2', 'число-2']], 1, ['son_2', 'value_2', 'число_2'], ['O‘zgaruvchi nomi raqam bilan boshlanmaydi va defis ishlatmaydi.', 'A variable name cannot start with a digit or contain a hyphen.', 'Имя переменной не начинается с цифры и не содержит дефис.']),
        BUILD(['yosh nomiga 16 qiymatini biriktiring.', 'Assign the value 16 to yosh.', 'Присвойте переменной yosh значение 16.'], ['yosh', ' = ', '16', ' == '], [0, 1, 2], ['yosh = 16', 'yosh = 16', 'yosh = 16'], ['Qiymat biriktirishda = belgisi ishlatiladi.', 'Use = to assign a value.', 'Для присваивания используется знак =.']),
        BUILD(['ism nomiga “Ali” matnini saqlang.', 'Store the text “Ali” in ism.', 'Сохраните текст «Ali» в переменной ism.'], ['ism', ' = ', '"Ali"', 'Ali'], [0, 1, 2], ['ism = Ali', 'ism = Ali', 'ism = Ali'], ['Matn qiymati qo‘shtirnoq bilan yoziladi.', 'A string value is written inside quotes.', 'Строковое значение записывается в кавычках.']),
        BUILD(['a qiymatini 5 taga oshiradigan ifodani yig‘ing.', 'Assemble an expression that increases a by 5.', 'Соберите выражение, увеличивающее a на 5.'], ['a', ' = ', 'a', ' + ', '5', ' == '], [0, 1, 2, 3, 4], ['a yangi qiymat oladi', 'a receives a new value', 'a получает новое значение'], ['O‘zgaruvchining yangi qiymatini hisoblash uchun eski qiymatidan foydalanish mumkin.', 'You can use the current value to calculate a new one.', 'Текущее значение можно использовать для вычисления нового.']),
        FIX(['O‘zgaruvchi nomidagi bo‘shliqni tuzating.', 'Fix the space in the variable name.', 'Исправьте пробел в имени переменной.'], 'user name = "Ali"', 'user_name = "Ali"', ['user_name = Ali', 'user_name = Ali', 'user_name = Ali'], ['Bo‘shliq o‘rniga pastki chiziq ishlating.', 'Use an underscore instead of a space.', 'Вместо пробела используйте подчёркивание.']),
        FIX(['Raqam bilan boshlangan nomni tuzating.', 'Fix the name that starts with a digit.', 'Исправьте имя, начинающееся с цифры.'], '2ball = 90', 'ball2 = 90', ['ball2 = 90', 'ball2 = 90', 'ball2 = 90'], ['O‘zgaruvchi nomini harf yoki pastki chiziqdan boshlang.', 'Start a variable name with a letter or underscore.', 'Начинайте имя переменной с буквы или подчёркивания.'])
      ]
    ),

    L(3, 1,
      ['Ma’lumot turlari', 'Data types', 'Типы данных'],
      ['int, float, str va bool turlari', 'The int, float, str and bool types', 'Типы int, float, str и bool'],
      THEORY(
        ['Ma’lumot turi qiymatning qanday turdagi ma’lumot ekanini bildiradi. Sonlar, matn va mantiqiy qiymatlar turli amallarni qo‘llab-quvvatlaydi.', 'A data type tells Python what kind of value it is handling. Numbers, text and Boolean values support different operations.', 'Тип данных сообщает Python, с каким значением он работает. Числа, текст и логические значения поддерживают разные операции.'],
        'sanoq = 8          # int\nnarx = 4.5         # float\nnom = "Kitob"       # str\nbor = True          # bool',
        [
          ['int — butun son.', 'int is an integer.', 'int — целое число.'],
          ['float — kasrli son.', 'float is a decimal number.', 'float — число с дробной частью.'],
          ['str matnni, bool esa True yoki False qiymatini bildiradi.', 'str stores text; bool stores True or False.', 'str хранит текст, а bool — True или False.']
        ],
        [
          ['4 va "4" bir xil tur emas: biri int, biri str.', '4 and "4" are not the same type: one is int, the other str.', '4 и "4" — разные типы: int и str.'],
          ['True va False katta harf bilan boshlanadi.', 'True and False begin with capital letters.', 'True и False пишутся с заглавной буквы.']
        ],
        ['type(qiymat) — qiymatning ma’lumot turini ko‘rsatadi.', 'type(value) returns the value’s data type.', 'type(значение) возвращает тип данных значения.'],
        'print(type(8).__name__)\nprint(type(4.5).__name__)\nprint(type("hi").__name__)\nprint(type(True).__name__)',
        ['int\nfloat\nstr\nbool', 'int\nfloat\nstr\nbool', 'int\nfloat\nstr\nbool']
      ),
      [
        MC(['8.25 qaysi turga kiradi?', 'Which type does 8.25 belong to?', 'К какому типу относится 8.25?'], 'type(8.25).__name__', [['int', 'float', 'str'], ['int', 'float', 'str'], ['int', 'float', 'str']], 1, ['float', 'float', 'float'], ['Kasr qismi bor son float turiga kiradi.', 'A number with a fractional part is a float.', 'Число с дробной частью относится к float.']),
        MC(['"42" qaysi ma’lumot turi?', 'What data type is "42"?', 'Какой тип данных у "42"?'], 'type("42").__name__', [['int', 'str', 'bool'], ['int', 'str', 'bool'], ['int', 'str', 'bool']], 1, ['str', 'str', 'str'], ['Qo‘shtirnoq ichidagi qiymat matn — str hisoblanadi.', 'A quoted value is text, so its type is str.', 'Значение в кавычках является текстом типа str.']),
        MC(['bool turida qaysi qiymatlar mavjud?', 'Which values belong to bool?', 'Какие значения относятся к bool?'], '', [['True va False', '0 dan 9 gacha', 'faqat matn'], ['True and False', '0 through 9', 'text only'], ['True и False', 'от 0 до 9', 'только текст']], 0, ['True / False', 'True / False', 'True / False'], ['bool faqat True yoki False mantiqiy qiymatlarini saqlaydi.', 'bool stores the logical values True or False.', 'bool хранит логические значения True или False.']),
        BUILD(['x nomiga 3.14 kasr sonini saqlang.', 'Store the decimal number 3.14 in x.', 'Сохраните десятичное число 3.14 в x.'], ['x', ' = ', '3.14', ' == '], [0, 1, 2], ['x = 3.14', 'x = 3.14', 'x = 3.14'], ['3.14 nuqtali kasr son bo‘lib, float turiga kiradi.', '3.14 is a decimal number and has the float type.', '3.14 — десятичное число типа float.']),
        BUILD(['faol nomiga True qiymatini bering.', 'Assign True to faol.', 'Присвойте True переменной faol.'], ['faol', ' = ', 'True', '"True"'], [0, 1, 2], ['True', 'True', 'True'], ['Mantiqiy qiymat True qo‘shtirnoqsiz yoziladi.', 'The Boolean value True is written without quotes.', 'Логическое значение True пишется без кавычек.']),
        BUILD(['matn nomli str o‘zgaruvchisini yarating.', 'Create a str variable named matn.', 'Создайте строковую переменную matn.'], ['matn', ' = ', '"Salom"', 'True'], [0, 1, 2], ['Salom', 'Salom', 'Привет'], ['Qo‘shtirnoq ichidagi qiymat str turidagi matndir.', 'A quoted value is a string of type str.', 'Значение в кавычках — строка типа str.']),
        FIX(['Butun son va matnni aralashtirmang. Tuzating.', 'Fix the mixed integer and string value.', 'Исправьте смешение целого числа и строки.'], 'yosh = "16"\nprint(yosh + 1)', 'yosh = 16\nprint(yosh + 1)', ['17', '17', '17'], ['Sonli hisob uchun yosh qiymatini int sifatida saqlang.', 'Store yosh as an int for numeric calculations.', 'Для числовых вычислений храните yosh как int.']),
        FIX(['Mantiqiy qiymat yozilishini tuzating.', 'Fix the Boolean value spelling.', 'Исправьте запись логического значения.'], 'tayyor = true', 'tayyor = True', ['True', 'True', 'True'], ['Python’da mantiqiy qiymat True katta harf bilan yoziladi.', 'In Python, Boolean True starts with a capital letter.', 'В Python логическое True пишется с заглавной буквы.'])
      ]
    ),

    L(4, 1,
      ['input() va tur o‘zgartirish', 'input() and type conversion', 'input() и преобразование типов'],
      ['Foydalanuvchidan qiymat olish', 'Read a value from the user', 'Получение значения от пользователя'],
      THEORY(
        ['input() foydalanuvchidan matn oladi. Hisoblash kerak bo‘lsa, matnni int() yoki float() yordamida songa aylantiring.', 'input() reads text from the user. When you need to calculate with it, convert the text using int() or float().', 'input() получает от пользователя текст. Для вычислений преобразуйте его в число с помощью int() или float().'],
        'ism = input("Ismingiz: ")\nyosh = int(input("Yoshingiz: "))\nprint(ism, yosh)',
        [
          ['input() kiritilgan qiymatni str ko‘rinishida qaytaradi.', 'input() returns the entered value as str.', 'input() возвращает введённое значение как str.'],
          ['int() matn ko‘rinishidagi butun sonni songa aylantiradi.', 'int() converts text representing an integer into a number.', 'int() преобразует текстовое целое число в число.'],
          ['print() ikkala qiymatni ekranga chiqaradi.', 'print() displays both values.', 'print() выводит оба значения.']
        ],
        [
          ['input() natijasiga darhol sonli amal qo‘shmang; avval turini tekshiring.', 'Do not perform numeric operations on input() before converting its type.', 'Не выполняйте числовые операции с input() до преобразования типа.'],
          ['int() ga butun son bo‘lmagan matn berilsa, ValueError yuz beradi.', 'Passing non-integer text to int() raises ValueError.', 'Если передать int() текст, не являющийся целым числом, возникнет ValueError.']
        ],
        ['int(input(...)) — kiritilgan matnni butun songa aylantiradi.', 'int(input(...)) converts entered text to an integer.', 'int(input(...)) преобразует введённый текст в целое число.'],
        'a = int("12")\nb = float("2.5")\nprint(a + b)',
        ['14.5', '14.5', '14.5']
      ),
      [
        MC(['input() odatda qanday turdagi qiymat qaytaradi?', 'What type does input() normally return?', 'Какой тип значения обычно возвращает input()?'], 'type(input_value).__name__', [['int', 'str', 'float'], ['int', 'str', 'float'], ['int', 'str', 'float']], 1, ['str', 'str', 'str'], ['input() foydalanuvchi kiritgan qiymatni matn sifatida oladi.', 'input() reads the user’s entry as text.', 'input() получает ввод пользователя как текст.']),
        MC(['"12" ni butun songa aylantiradigan funksiya qaysi?', 'Which function converts "12" to an integer?', 'Какая функция преобразует "12" в целое число?'], '', [['str()', 'int()', 'bool()'], ['str()', 'int()', 'bool()'], ['str()', 'int()', 'bool()']], 1, ['12', '12', '12'], ['int() butun son qiymatini yaratadi.', 'int() creates an integer value.', 'int() создаёт целочисленное значение.']),
        MC(['"3.5" matnini kasr songa aylantirish uchun nima ishlatiladi?', 'Which function converts the text "3.5" to a decimal number?', 'Какая функция преобразует текст "3.5" в десятичное число?'], '', [['int()', 'float()', 'str()'], ['int()', 'float()', 'str()'], ['int()', 'float()', 'str()']], 1, ['3.5', '3.5', '3.5'], ['float() kasr sonni ifodalaydi.', 'float() represents a decimal number.', 'float() представляет десятичное число.']),
        BUILD(['Foydalanuvchi kiritgan yoshni butun songa aylantiring.', 'Convert the entered age to an integer.', 'Преобразуйте введённый возраст в целое число.'], ['yosh = ', 'int(', 'input("Age: ")', ')', 'str('], [0, 1, 2, 3], ['yosh son sifatida saqlandi', 'age stored as a number', 'возраст сохранён как число'], ['input() natijasini int() ichiga joylashtiring.', 'Place the input() call inside int().', 'Поместите вызов input() внутрь int().']),
        BUILD(['12 matnini songa aylantiring.', 'Convert the text 12 into a number.', 'Преобразуйте текст 12 в число.'], ['son = ', 'int(', '"12"', ')', 'float('], [0, 1, 2, 3], ['12', '12', '12'], ['int("12") matnni butun songa aylantiradi.', 'int("12") converts the text to an integer.', 'int("12") преобразует текст в целое число.']),
        BUILD(['2.5 matnini kasr songa aylantiring.', 'Convert the text 2.5 into a decimal number.', 'Преобразуйте текст 2.5 в десятичное число.'], ['float(', '"2.5"', ')', 'int('], [0, 1, 2], ['2.5', '2.5', '2.5'], ['float() kasr son uchun ishlatiladi.', 'Use float() for a decimal number.', 'Для десятичного числа используется float().']),
        FIX(['Matematik amal oldidan input natijasini songa aylantiring.', 'Convert the input result to a number before calculating.', 'Преобразуйте результат input() в число перед вычислением.'], 'yosh = input("Yosh: ")\nprint(yosh + 1)', 'yosh = int(input("Yosh: "))\nprint(yosh + 1)', ['Yosh son sifatida olindi', 'Age read as a number', 'Возраст получен как число'], ['input() matn qaytaradi; int() bilan son ko‘rinishiga o‘tkazing.', 'input() returns text; convert it with int().', 'input() возвращает текст; преобразуйте его через int().']),
        FIX(['float() funksiyasi qavsini yoping.', 'Close the float() function call.', 'Закройте скобку вызова float().'], 'narx = float("4.5"', 'narx = float("4.5")', ['4.5', '4.5', '4.5'], ['Funksiya chaqiruvida ochilgan qavs yopilishi kerak.', 'The function call must close its opening parenthesis.', 'Вызов функции должен закрывать открывающую скобку.'])
      ]
    ),

    L(5, 2,
      ['Matematik operatorlar', 'Arithmetic operators', 'Арифметические операторы'],
      ['Hisoblash va ifodalar tartibi', 'Calculations and expression order', 'Вычисления и порядок выражений'],
      THEORY(
        ['Operatorlar sonlar ustida amal bajaradi. Python’da + qo‘shadi, - ayiradi, * ko‘paytiradi, / bo‘ladi; // butun bo‘lish, % qoldiq, ** darajadir.', 'Operators perform actions on numbers. In Python, + adds, - subtracts, * multiplies, / divides, // floors division, % gives the remainder, and ** raises a power.', 'Операторы выполняют действия с числами. В Python + складывает, - вычитает, * умножает, / делит, // выполняет целочисленное деление, % даёт остаток, а ** возводит в степень.'],
        'a = 17\nb = 5\nprint(a // b)\nprint(a % b)',
        [
          ['17 ni 5 ga butun bo‘lsak, natija 3.', 'Floor division of 17 by 5 gives 3.', 'Целочисленное деление 17 на 5 даёт 3.'],
          ['17 ni 5 ga bo‘lgandagi qoldiq 2.', 'The remainder when 17 is divided by 5 is 2.', 'Остаток от деления 17 на 5 равен 2.'],
          ['Har bir print() o‘z natijasini alohida qatorda ko‘rsatadi.', 'Each print() displays its result on a separate line.', 'Каждый print() выводит результат на отдельной строке.']
        ],
        [
          ['/ va // farq qiladi: biri kasrli bo‘lish, biri butun bo‘lish.', '/ and // differ: true division versus floor division.', '/ и // различаются: обычное и целочисленное деление.'],
          ['Operatorlar tartibini o‘zgartirish uchun qavslardan foydalaning.', 'Use parentheses to change the order of operations.', 'Используйте скобки, чтобы изменить порядок операций.']
        ],
        ['** darajaga ko‘taradi; % bo‘lish qoldig‘ini beradi.', '** raises a power; % returns a division remainder.', '** возводит в степень; % возвращает остаток от деления.'],
        'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
        ['14\n20', '14\n20', '14\n20']
      ),
      [
        MC(['17 // 5 natijasi nima?', 'What is the result of 17 // 5?', 'Чему равно 17 // 5?'], 'print(17 // 5)', [['3', '3.4', '2'], ['3', '3.4', '2'], ['3', '3.4', '2']], 0, ['3', '3', '3'], ['// butun bo‘lish natijasini qaytaradi.', '// returns the floor-division result.', '// возвращает результат целочисленного деления.']),
        MC(['17 % 5 natijasi nima?', 'What is the result of 17 % 5?', 'Чему равно 17 % 5?'], 'print(17 % 5)', [['2', '3', '5'], ['2', '3', '5'], ['2', '3', '5']], 0, ['2', '2', '2'], ['% bo‘lishdan qolgan 2 ni qaytaradi.', '% returns the remainder, which is 2.', '% возвращает остаток, равный 2.']),
        MC(['2 ** 3 nimani hisoblaydi?', 'What does 2 ** 3 calculate?', 'Что вычисляет 2 ** 3?'], 'print(2 ** 3)', [['6', '8', '9'], ['6', '8', '9'], ['6', '8', '9']], 1, ['8', '8', '8'], ['** darajaga ko‘taradi: 2 × 2 × 2 = 8.', '** raises to a power: 2 × 2 × 2 = 8.', '** возводит в степень: 2 × 2 × 2 = 8.']),
        BUILD(['10 dan 4 ni ayiradigan ifodani yig‘ing.', 'Assemble an expression that subtracts 4 from 10.', 'Соберите выражение, вычитающее 4 из 10.'], ['print(', '10', ' - ', '4', ')', '+'], [0, 1, 2, 3, 4], ['6', '6', '6'], ['Ayirish operatori - belgisi bilan yoziladi.', 'The subtraction operator is the - symbol.', 'Оператор вычитания обозначается знаком -.']),
        BUILD(['6 ni 7 ga ko‘paytiring.', 'Multiply 6 by 7.', 'Умножьте 6 на 7.'], ['print(', '6', ' * ', '7', ')', '/'], [0, 1, 2, 3, 4], ['42', '42', '42'], ['Ko‘paytirish uchun * operatorini ishlating.', 'Use the * operator for multiplication.', 'Для умножения используйте оператор *.']),
        BUILD(['9 ning kvadratini hisoblang.', 'Calculate the square of 9.', 'Вычислите квадрат числа 9.'], ['print(', '9', ' ** ', '2', ')', '*'], [0, 1, 2, 3, 4], ['81', '81', '81'], ['Kvadrat — sonni 2-darajaga ko‘tarish.', 'A square raises a number to the power of 2.', 'Квадрат — возведение числа во вторую степень.']),
        FIX(['Qavslar yordamida avval qo‘shishni bajaring.', 'Use parentheses to perform addition first.', 'Используйте скобки, чтобы сначала выполнить сложение.'], 'print(2 + 3 * 4)', 'print((2 + 3) * 4)', ['20', '20', '20'], ['Ko‘paytirish avval bajariladi; qavs qo‘shishni birinchi qiladi.', 'Multiplication normally comes first; parentheses make addition happen first.', 'Обычно умножение выполняется первым; скобки меняют порядок.']),
        FIX(['Butun bo‘lish operatorini tuzating.', 'Fix the floor-division operator.', 'Исправьте оператор целочисленного деления.'], 'print(17 / 5)', 'print(17 // 5)', ['3', '3', '3'], ['Butun bo‘lish uchun ikkita qiya chiziq // ishlatiladi.', 'Use two slashes // for floor division.', 'Для целочисленного деления используются две косые черты //.'])
      ]
    ),

    L(6, 2,
      ['Taqqoslash va mantiq', 'Comparisons and logic', 'Сравнения и логика'],
      ['True, False va mantiqiy operatorlar', 'True, False and Boolean operators', 'True, False и логические операторы'],
      THEORY(
        ['Taqqoslash ifodasi shartni tekshiradi va True yoki False qaytaradi. and, or, not operatorlari bir nechta mantiqiy shartni birlashtiradi.', 'A comparison checks a condition and returns True or False. The and, or and not operators combine or invert logical conditions.', 'Сравнение проверяет условие и возвращает True или False. Операторы and, or и not объединяют или инвертируют логические условия.'],
        'yosh = 16\nprint(yosh >= 13)\nprint(yosh < 18 and yosh > 10)',
        [
          ['>= “katta yoki teng” degani.', '>= means “greater than or equal to”.', '>= означает «больше или равно».'],
          ['Birinchi print() shart natijasini chiqaradi.', 'The first print() displays the condition result.', 'Первый print() выводит результат условия.'],
          ['and ikkala shart ham rost bo‘lishini talab qiladi.', 'and requires both conditions to be true.', 'and требует, чтобы оба условия были истинными.']
        ],
        [
          ['Tenglikni tekshirish uchun == ishlating, = emas.', 'Use == for equality, not =.', 'Для проверки равенства используйте ==, а не =.'],
          ['and va or so‘zlari kichik harflarda yoziladi.', 'Write and and or in lowercase.', 'Пишите and и or строчными буквами.']
        ],
        ['a == b — teng; a != b — teng emas; and — ikkala shart rost.', 'a == b tests equality; a != b tests inequality; and requires both conditions.', 'a == b проверяет равенство; a != b — неравенство; and требует истинности обоих условий.'],
        'print(7 > 3)\nprint(7 == 3)\nprint(not False)',
        ['True\nFalse\nTrue', 'True\nFalse\nTrue', 'True\nFalse\nTrue']
      ),
      [
        MC(['9 != 4 natijasi qanday?', 'What is the result of 9 != 4?', 'Каков результат 9 != 4?'], 'print(9 != 4)', [['True', 'False', '9'], ['True', 'False', '9'], ['True', 'False', '9']], 0, ['True', 'True', 'True'], ['!= ikki qiymat teng emasligini tekshiradi.', '!= checks that two values are not equal.', '!= проверяет, что два значения не равны.']),
        MC(['True and False natijasi nima?', 'What is the result of True and False?', 'Чему равно True and False?'], 'print(True and False)', [['True', 'False', 'None'], ['True', 'False', 'None'], ['True', 'False', 'None']], 1, ['False', 'False', 'False'], ['and rost chiqishi uchun ikkala qism ham True bo‘lishi kerak.', 'and is true only when both parts are true.', 'and истинно, только если обе части истинны.']),
        MC(['not True nimani qaytaradi?', 'What does not True return?', 'Что возвращает not True?'], 'print(not True)', [['True', 'False', '0'], ['True', 'False', '0'], ['True', 'False', '0']], 1, ['False', 'False', 'False'], ['not mantiqiy qiymatni teskarisiga o‘zgartiradi.', 'not reverses a Boolean value.', 'not инвертирует логическое значение.']),
        BUILD(['x 10 dan katta va 20 dan kichikligini tekshiring.', 'Check that x is greater than 10 and less than 20.', 'Проверьте, что x больше 10 и меньше 20.'], ['x > 10', ' and ', 'x < 20', ' or '], [0, 1, 2], ['Ikkala shart rost bo‘lishi kerak', 'Both conditions must be true', 'Оба условия должны быть истинны'], ['and ikkala taqqoslash rost bo‘lishini talab qiladi.', 'and requires both comparisons to be true.', 'and требует истинности обоих сравнений.']),
        BUILD(['a va b tengligini tekshiring.', 'Check whether a and b are equal.', 'Проверьте, равны ли a и b.'], ['a', ' == ', 'b', ' = '], [0, 1, 2], ['True yoki False', 'True or False', 'True или False'], ['Tenglikni tekshirish operatori ==.', 'The equality comparison operator is ==.', 'Оператор сравнения на равенство — ==.']),
        BUILD(['yosh 18 ga teng emasligini tekshiring.', 'Check that yosh is not equal to 18.', 'Проверьте, что yosh не равен 18.'], ['yosh', ' != ', '18', ' == '], [0, 1, 2], ['True yoki False', 'True or False', 'True или False'], ['Teng emas operatori != ko‘rinishida yoziladi.', 'The not-equal operator is written !=.', 'Оператор «не равно» записывается как !=.']),
        FIX(['Tenglikni tekshiruvchi operatorni tuzating.', 'Fix the equality comparison operator.', 'Исправьте оператор проверки равенства.'], 'if x = 5:', 'if x == 5:', ['Shart to‘g‘ri', 'Condition is valid', 'Условие записано верно'], ['Shart ichida tenglikni == bilan tekshiring.', 'Use == to compare equality in a condition.', 'Для сравнения на равенство используйте ==.']),
        FIX(['Mantiqiy operatorni kichik harfga o‘tkazing.', 'Change the logical operator to lowercase.', 'Запишите логический оператор строчными буквами.'], 'print(True AND False)', 'print(True and False)', ['False', 'False', 'False'], ['Python kalit so‘zlari and kichik harflarda yoziladi.', 'Python’s and keyword is lowercase.', 'Ключевое слово and в Python пишется строчными буквами.'])
      ]
    ),

    L(7, 2,
      ['if, elif va else', 'if, elif and else', 'if, elif и else'],
      ['Shartga qarab turli yo‘l tanlash', 'Choose a path based on a condition', 'Выбор действия по условию'],
      THEORY(
        ['Shart operatorlari dasturga qaror qabul qilish imkonini beradi. Python if shartini tekshiradi; u yolg‘on bo‘lsa elif yoki else qismi ko‘rib chiqiladi.', 'Conditional statements let a program make decisions. Python checks if first; if it is false, it can check elif or use else.', 'Условные операторы позволяют программе принимать решения. Python сначала проверяет if; если условие ложно, проверяется elif или выполняется else.'],
        'ball = 82\nif ball >= 90:\n    print("A")\nelif ball >= 70:\n    print("B")\nelse:\n    print("C")',
        [
          ['if birinchi shartni tekshiradi.', 'if checks the first condition.', 'if проверяет первое условие.'],
          ['elif oldingi shartlar bajarilmaganda tekshiriladi.', 'elif is checked when earlier conditions were false.', 'elif проверяется, если предыдущие условия ложны.'],
          ['else qolgan barcha holatlarni qamrab oladi.', 'else covers all remaining cases.', 'else охватывает все оставшиеся случаи.']
        ],
        [
          ['if, elif va else qatorlari : bilan tugaydi.', 'Lines with if, elif and else end with :.', 'Строки if, elif и else заканчиваются символом :.'],
          ['Ichki blok bir xil chekinish (odatda 4 bo‘sh joy) bilan yoziladi.', 'The block uses consistent indentation, usually four spaces.', 'Блок записывается с одинаковым отступом, обычно четыре пробела.']
        ],
        ['if shart: — rost bo‘lsa ichki blok bajariladi.', 'if condition: runs its indented block when the condition is true.', 'if условие: выполняет блок с отступом, если условие истинно.'],
        'harorat = 24\nif harorat > 30:\n    print("Issiq")\nelse:\n    print("Me’yor")',
        ['Me’yor', 'Comfortable', 'Нормально']
      ),
      [
        MC(['ball=82 bo‘lsa qaysi baho chiqadi?', 'Which grade is displayed when ball=82?', 'Какая оценка выводится при ball=82?'], 'ball = 82\nif ball >= 90:\n    print("A")\nelif ball >= 70:\n    print("B")\nelse:\n    print("C")', [['A', 'B', 'C'], ['A', 'B', 'C'], ['A', 'B', 'C']], 1, ['B', 'B', 'B'], ['82 birinchi shartdan o‘tmaydi, ammo 70 dan katta.', '82 fails the first condition but is at least 70.', '82 не проходит первое условие, но не меньше 70.']),
        MC(['Qolgan barcha holatlarni qaysi qism ushlaydi?', 'Which branch handles all remaining cases?', 'Какая ветка обрабатывает все остальные случаи?'], '', [['if', 'elif', 'else'], ['if', 'elif', 'else'], ['if', 'elif', 'else']], 2, ['else', 'else', 'else'], ['else oldingi shartlarning hech biri rost bo‘lmaganda ishlaydi.', 'else runs when none of the previous conditions are true.', 'else выполняется, когда ни одно из предыдущих условий не истинно.']),
        MC(['Shart operatoridan keyin qaysi belgi yoziladi?', 'Which symbol follows a conditional header?', 'Какой символ ставится после заголовка условия?'], 'if x > 0', [[':', ';', '.'], [':', ';', '.'], [':', ';', '.']], 0, [':', ':', ':'], ['Shart sarlavhasidan keyin ikki nuqta qo‘yiladi.', 'A colon follows the condition header.', 'После заголовка условия ставится двоеточие.']),
        BUILD(['x musbat bo‘lsa degan shartni yig‘ing.', 'Assemble the condition “if x is positive”.', 'Соберите условие «если x положительное».'], ['if ', 'x', ' > ', '0', ':', 'else'], [0, 1, 2, 3, 4], ['Shart sarlavhasi tayyor', 'Condition header ready', 'Заголовок условия готов'], ['if shartidan keyin ikki nuqta qo‘yiladi.', 'A colon follows an if condition.', 'После условия if ставится двоеточие.']),
        BUILD(['Agar ball 60 dan kichik bo‘lsa, else qismini yozing.', 'Build the else branch for a score below 60.', 'Соберите ветку else для балла ниже 60.'], ['else', ':', 'print("Qayta")', 'elif'], [0, 1, 2], ['Qayta', 'Try again', 'Повторить'], ['else: dan keyin ichki kod chekinish bilan yoziladi.', 'Indent the statement below else:.', 'После else: оператор записывается с отступом.']),
        BUILD(['70 yoki undan yuqori natijani tekshiruvchi elif qatorini yig‘ing.', 'Assemble an elif line for a score of at least 70.', 'Соберите строку elif для результата не ниже 70.'], ['elif ', 'ball', ' >= ', '70', ':', 'if'], [0, 1, 2, 3, 4], ['elif ball >= 70:', 'elif ball >= 70:', 'elif ball >= 70:'], ['elif oldingi shart bajarilmaganda keyingi shartni tekshiradi.', 'elif checks another condition when earlier ones fail.', 'elif проверяет следующее условие, когда предыдущие не сработали.']),
        FIX(['if qatoriga yetishmayotgan ikki nuqtani qo‘shing.', 'Add the missing colon to the if line.', 'Добавьте пропущенное двоеточие в строку if.'], 'if x > 3\n    print(x)', 'if x > 3:\n    print(x)', ['Kod to‘g‘ri', 'Code is valid', 'Код верен'], ['if sarlavhasi ikki nuqta bilan tugaydi.', 'An if header ends with a colon.', 'Заголовок if заканчивается двоеточием.']),
        FIX(['Ichki print qatoriga chekinish qo‘shing.', 'Add indentation to the inner print line.', 'Добавьте отступ перед внутренней строкой print.'], 'if x > 0:\nprint(x)', 'if x > 0:\n    print(x)', ['Kod to‘g‘ri', 'Code is valid', 'Код верен'], ['Shart ichidagi buyruqlar 4 bo‘sh joy bilan suriladi.', 'Statements inside the condition are indented by four spaces.', 'Команды внутри условия сдвигаются на четыре пробела.'])
      ]
    ),

    L(8, 2,
      ['Matnlar va f-string', 'Strings and f-strings', 'Строки и f-строки'],
      ['Matnni birlashtirish, formatlash va qidirish', 'Join, format and inspect text', 'Объединение, форматирование и поиск в тексте'],
      THEORY(
        ['str — belgilar ketma-ketligi. Uni birlashtirish, kesish, metodlar bilan o‘zgartirish va f-string orqali qiymatlarni matnga joylash mumkin.', 'A str is a sequence of characters. You can join it, slice it, transform it with methods, and insert values using an f-string.', 'str — последовательность символов. Её можно объединять, срезать, изменять методами и вставлять значения через f-строку.'],
        'ism = "Anvar"\nshahar = "Namangan"\nprint(f"{ism} — {shahar}")',
        [
          ['f harfi satr oldidan yozilib, { } ichida ifodani hisoblaydi.', 'The f prefix lets Python evaluate expressions inside { }.', 'Префикс f позволяет вычислять выражения внутри { }.'],
          ['.upper() matnni katta harflarga o‘tkazadi.', '.upper() converts text to uppercase.', '.upper() переводит текст в верхний регистр.'],
          ['.strip() boshidagi va oxiridagi ortiqcha bo‘shliqlarni olib tashlaydi.', '.strip() removes surrounding whitespace.', '.strip() удаляет пробелы по краям строки.']
        ],
        [
          ['Oddiy satr ichidagi {ism} avtomatik almashtirilmaydi — f prefiksi kerak.', 'A normal string does not interpolate {ism}; use the f prefix.', 'Обычная строка не подставляет {ism}; нужен префикс f.'],
          ['Matnlarni indekslash 0 dan boshlanadi.', 'String indexing starts at 0.', 'Индексация строк начинается с 0.']
        ],
        ['f"Salom, {ism}" — o‘zgaruvchi qiymatini satr ichiga joylaydi.', 'f"Hello, {name}" inserts a variable value into a string.', 'f"Привет, {name}" вставляет значение переменной в строку.'],
        'ism = "Ali"\nprint(ism.upper())\nprint(f"Salom, {ism}!")',
        ['ALI\nSalom, Ali!', 'ALI\nHello, Ali!', 'ALI\nПривет, Ali!']
      ),
      [
        MC(['"python".upper() natijasi qanday?', 'What is the result of "python".upper()?', 'Каков результат "python".upper()?'], 'print("python".upper())', [['python', 'PYTHON', 'Python'], ['python', 'PYTHON', 'Python'], ['python', 'PYTHON', 'Python']], 1, ['PYTHON', 'PYTHON', 'PYTHON'], ['upper() barcha harflarni katta harfga o‘tkazadi.', 'upper() converts all letters to uppercase.', 'upper() переводит все буквы в верхний регистр.']),
        MC(['"Salom"[1] qaysi belgini qaytaradi?', 'Which character does "Salom"[1] return?', 'Какой символ возвращает "Salom"[1]?'], 'print("Salom"[1])', [['S', 'a', 'l'], ['S', 'a', 'l'], ['S', 'a', 'l']], 1, ['a', 'a', 'а'], ['Indeks 0 birinchi belgini bildiradi, 1 esa ikkinchisini.', 'Index 0 is the first character; index 1 is the second.', 'Индекс 0 — первый символ, индекс 1 — второй.']),
        MC(['f-string ichida o‘zgaruvchi qaysi qavsga yoziladi?', 'Which braces hold a variable in an f-string?', 'В какие скобки помещается переменная в f-строке?'], '', [['( )', '[ ]', '{ }'], ['( )', '[ ]', '{ }'], ['( )', '[ ]', '{ }']], 2, ['{ }', '{ }', '{ }'], ['f-string ifodalarni jingalak qavslar ichida hisoblaydi.', 'An f-string evaluates expressions inside curly braces.', 'f-строка вычисляет выражения внутри фигурных скобок.']),
        BUILD(['ism qiymatini f-string ichida chiqaring.', 'Display the name inside an f-string.', 'Выведите имя с помощью f-строки.'], ['print(f"', 'Salom, ', '{ism}', '!")', 'print("'], [0, 1, 2, 3], ['Salom, Anvar!', 'Hello, Anvar!', 'Привет, Anvar!'], ['f prefiksi va {ism} o‘zgaruvchini satrga joylaydi.', 'The f prefix and {ism} insert the variable into the string.', 'Префикс f и {ism} вставляют переменную в строку.']),
        BUILD(['matnni katta harflarga o‘tkazing.', 'Convert matn to uppercase.', 'Преобразуйте matn в верхний регистр.'], ['print(', 'matn', '.upper()', ')', '.lower()'], [0, 1, 2, 3], ['KATTA HARFLAR', 'UPPERCASE', 'ЗАГЛАВНЫЕ'], ['upper() metodini o‘zgaruvchi nomidan keyin nuqta bilan chaqiring.', 'Call upper() after the variable name with a dot.', 'Вызовите upper() после имени переменной через точку.']),
        BUILD(['matnning chetidagi bo‘shliqlarni olib tashlang.', 'Remove surrounding spaces from matn.', 'Удалите пробелы по краям matn.'], ['matn', '.strip()', '(', ')', '.split()'], [0, 1, 2, 3], ['Toza matn', 'Trimmed text', 'Текст без пробелов'], ['strip() satrning boshidagi va oxiridagi bo‘shliqlarni olib tashlaydi.', 'strip() removes whitespace from the start and end.', 'strip() удаляет пробелы в начале и конце строки.']),
        FIX(['f-string prefiksini qo‘shing.', 'Add the missing f-string prefix.', 'Добавьте префикс f для f-строки.'], 'print("Salom, {ism}")', 'print(f"Salom, {ism}")', ['Salom, Ali', 'Hello, Ali', 'Привет, Ali'], ['O‘zgaruvchi qiymatini joylashtirish uchun satr oldiga f yoziladi.', 'Put f before the string to interpolate a variable.', 'Чтобы подставить значение переменной, поставьте f перед строкой.']),
        FIX(['Metod nomini to‘g‘rilang: katta harflar.', 'Fix the method name for uppercase.', 'Исправьте название метода для верхнего регистра.'], 'print("python".uppercase())', 'print("python".upper())', ['PYTHON', 'PYTHON', 'PYTHON'], ['Python string metodining nomi upper().', 'The Python string method is named upper().', 'Метод строки Python называется upper().'])
      ]
    ),

    L(9, 3,
      ['for va range()', 'for and range()', 'for и range()'],
      ['Ketma-ketlik bo‘ylab takrorlash', 'Repeat over a sequence', 'Повторение по последовательности'],
      THEORY(
        ['for sikli ketma-ketlikdagi har bir element uchun blokni bajaradi. range() esa sonlar ketma-ketligini yaratadi.', 'A for loop runs its block for each item in a sequence. range() creates a sequence of numbers.', 'Цикл for выполняет блок для каждого элемента последовательности. range() создаёт последовательность чисел.'],
        'for i in range(4):\n    print(i)',
        [
          ['i har bir takrorlanishda navbatdagi qiymatni oladi.', 'i receives the next value on each iteration.', 'i получает следующее значение на каждой итерации.'],
          ['range(4) 0, 1, 2, 3 qiymatlarini beradi.', 'range(4) produces 0, 1, 2 and 3.', 'range(4) выдаёт значения 0, 1, 2 и 3.'],
          ['Ichki print qatori sikl ichida bajariladi.', 'The indented print statement runs inside the loop.', 'Строка print с отступом выполняется внутри цикла.']
        ],
        [
          ['range(4) 4 sonini o‘z ichiga olmaydi.', 'range(4) does not include 4.', 'range(4) не включает число 4.'],
          ['Sikl tanasi chekinish bilan yoziladi.', 'The loop body must be indented.', 'Тело цикла должно иметь отступ.']
        ],
        ['for nom in range(n): — 0 dan n-1 gacha takrorlaydi.', 'for name in range(n): iterates from 0 through n-1.', 'for имя in range(n): повторяется от 0 до n-1.'],
        'for son in range(1, 4):\n    print(son * 2)',
        ['2\n4\n6', '2\n4\n6', '2\n4\n6']
      ),
      [
        MC(['range(3) qaysi sonlarni beradi?', 'Which numbers does range(3) produce?', 'Какие числа создаёт range(3)?'], 'list(range(3))', [['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3']], 1, ['[0, 1, 2]', '[0, 1, 2]', '[0, 1, 2]'], ['range(n) 0 dan boshlanadi va n-1 da to‘xtaydi.', 'range(n) starts at 0 and stops at n-1.', 'range(n) начинается с 0 и заканчивается на n-1.']),
        MC(['Quyidagi sikl necha marta bajariladi?', 'How many times does this loop run?', 'Сколько раз выполнится этот цикл?'], 'for x in range(5):\n    print(x)', [['4', '5', '6'], ['4', '5', '6'], ['4', '5', '6']], 1, ['5 marta', '5 times', '5 раз'], ['range(5) beshta qiymat beradi: 0 dan 4 gacha.', 'range(5) produces five values, from 0 to 4.', 'range(5) создаёт пять значений — от 0 до 4.']),
        MC(['range(2, 5) nimani beradi?', 'What does range(2, 5) produce?', 'Что создаёт range(2, 5)?'], 'list(range(2, 5))', [['2, 3, 4', '2, 3, 4, 5', '3, 4, 5'], ['2, 3, 4', '2, 3, 4, 5', '3, 4, 5'], ['2, 3, 4', '2, 3, 4, 5', '3, 4, 5']], 0, ['[2, 3, 4]', '[2, 3, 4]', '[2, 3, 4]'], ['Boshlanish qiymati kiradi, yakun qiymati kirmaydi.', 'The start value is included; the stop value is excluded.', 'Начальное значение включается, конечное — нет.']),
        BUILD(['0 dan 2 gacha takrorlanadigan sikl sarlavhasini yig‘ing.', 'Assemble a loop header that iterates from 0 to 2.', 'Соберите заголовок цикла от 0 до 2.'], ['for ', 'i', ' in ', 'range(3)', ':', 'while'], [0, 1, 2, 3, 4], ['Sikl 3 marta takrorlanadi', 'The loop runs 3 times', 'Цикл выполнится 3 раза'], ['range(3) uchta qiymat hosil qiladi.', 'range(3) produces three values.', 'range(3) создаёт три значения.']),
        BUILD(['1 dan 5 gacha bo‘lgan ketma-ketlikni yarating.', 'Create a sequence from 1 through 5.', 'Создайте последовательность от 1 до 5.'], ['range(', '1', ', ', '6', ')', '5'], [0, 1, 2, 3, 4], ['1, 2, 3, 4, 5', '1, 2, 3, 4, 5', '1, 2, 3, 4, 5'], ['range(1, 6) 1 ni oladi, 6 ni olmaydi.', 'range(1, 6) includes 1 and excludes 6.', 'range(1, 6) включает 1, но не включает 6.']),
        BUILD(['Sikl ichida i qiymatini chiqarish buyrug‘ini yig‘ing.', 'Assemble a statement that prints i inside a loop.', 'Соберите команду для вывода i внутри цикла.'], ['print(', 'i', ')', 'input('], [0, 1, 2], ['0, 1, 2 ...', '0, 1, 2 ...', '0, 1, 2 ...'], ['print(i) har bir aylanishdagi qiymatni chiqaradi.', 'print(i) displays the value from each iteration.', 'print(i) выводит значение на каждой итерации.']),
        FIX(['Sikl tanasiga chekinish qo‘shing.', 'Indent the loop body.', 'Добавьте отступ в тело цикла.'], 'for i in range(3):\nprint(i)', 'for i in range(3):\n    print(i)', ['0\n1\n2', '0\n1\n2', '0\n1\n2'], ['for ichidagi kod bir xil chekinishda yoziladi.', 'Code inside for must use consistent indentation.', 'Код внутри for должен иметь одинаковый отступ.']),
        FIX(['range() ichidagi ortiqcha chegarani olib tashlang.', 'Correct the stop value in range().', 'Исправьте конечное значение в range().'], 'for i in range(1, 4):\n    print(i)', 'for i in range(1, 5):\n    print(i)', ['1\n2\n3\n4', '1\n2\n3\n4', '1\n2\n3\n4'], ['1 dan 4 gacha sonlar chiqishi uchun stop qiymati 5 bo‘lishi kerak.', 'To include 4, the stop value must be 5.', 'Чтобы включить 4, конечное значение должно быть 5.'])
      ]
    ),

    L(10, 3,
      ['while sikli', 'while loops', 'Цикл while'],
      ['Shart rost ekan takrorlash', 'Repeat while a condition is true', 'Повторять, пока условие истинно'],
      THEORY(
        ['while sikli shart True bo‘lib turgan vaqt davomida ishlaydi. Har aylanishda shartga ta’sir qiladigan qiymatni yangilash muhim.', 'A while loop runs as long as its condition is True. Update a value that affects the condition on each iteration.', 'Цикл while работает, пока условие равно True. На каждой итерации важно менять значение, влияющее на условие.'],
        'qadam = 1\nwhile qadam <= 3:\n    print(qadam)\n    qadam += 1',
        [
          ['while shartni har aylanish boshida tekshiradi.', 'while checks the condition at the start of every iteration.', 'while проверяет условие в начале каждой итерации.'],
          ['qadam += 1 qiymatni bittaga oshiradi.', 'qadam += 1 increases the value by one.', 'qadam += 1 увеличивает значение на единицу.'],
          ['Shart False bo‘lgach, sikl tugaydi.', 'The loop ends when the condition becomes False.', 'Цикл завершается, когда условие становится False.']
        ],
        [
          ['Shartga ta’sir qiladigan qiymat yangilanmasa, sikl cheksiz davom etishi mumkin.', 'If the condition variable is not updated, the loop may never end.', 'Если переменная условия не меняется, цикл может стать бесконечным.'],
          ['while qatoridan keyin : va tana uchun chekinish kerak.', 'A while header needs : and an indented body.', 'После while нужна :, а тело цикла должно иметь отступ.']
        ],
        ['while shart: — shart rost bo‘lsa, ichki blok takrorlanadi.', 'while condition: repeats the indented block while the condition is true.', 'while условие: повторяет блок с отступом, пока условие истинно.'],
        'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1',
        ['3\n2\n1', '3\n2\n1', '3\n2\n1']
      ),
      [
        MC(['while n < 3 va n=0 bo‘lsa, n oshirilsa sikl necha marta ishlaydi?', 'If n=0 and the loop is while n < 3 with n increasing, how many times does it run?', 'Если n=0, цикл while n < 3 увеличивает n. Сколько раз он выполнится?'], 'n = 0\nwhile n < 3:\n    n += 1', [['2', '3', '4'], ['2', '3', '4'], ['2', '3', '4']], 1, ['3 marta', '3 times', '3 раза'], ['n 0, 1, 2 qiymatlarida shartdan o‘tadi.', 'The loop runs for n values 0, 1 and 2.', 'Цикл выполняется при n равном 0, 1 и 2.']),
        MC(['Sikl qachon to‘xtaydi?', 'When does a while loop stop?', 'Когда останавливается цикл while?'], '', [['Shart False bo‘lganda', 'Har doim 1 marta', 'Faqat break yozilganda'], ['When the condition is False', 'Always after one run', 'Only when break is used'], ['Когда условие False', 'Всегда после одного раза', 'Только при break']], 0, ['Shart False', 'Condition False', 'Условие False'], ['while shart False bo‘lganda keyingi aylanishni boshlamaydi.', 'while does not begin another iteration when its condition is False.', 'while не начинает следующую итерацию, когда условие False.']),
        MC(['n -= 1 nima qiladi?', 'What does n -= 1 do?', 'Что делает n -= 1?'], 'n = 5\nn -= 1', [['n ni 1 ga oshiradi', 'n ni 1 ga kamaytiradi', 'n ni o‘chiradi'], ['Increases n by 1', 'Decreases n by 1', 'Deletes n'], ['Увеличивает n на 1', 'Уменьшает n на 1', 'Удаляет n']], 1, ['4', '4', '4'], ['-= operatori qiymatdan 1 ni ayiradi.', 'The -= operator subtracts 1 from the value.', 'Оператор -= вычитает 1 из значения.']),
        BUILD(['n 0 dan katta ekan, shartli sikl sarlavhasini yozing.', 'Build a loop header that runs while n is positive.', 'Соберите заголовок цикла, пока n больше нуля.'], ['while ', 'n', ' > ', '0', ':', 'for'], [0, 1, 2, 3, 4], ['Shart rost bo‘lsa davom etadi', 'Continues while true', 'Продолжается, пока условие истинно'], ['while n > 0: shart rost ekan siklni davom ettiradi.', 'while n > 0: continues while the condition is true.', 'while n > 0: продолжает цикл, пока условие истинно.']),
        BUILD(['n qiymatini bittaga oshiring.', 'Increase n by one.', 'Увеличьте n на единицу.'], ['n', ' += ', '1', ' -= '], [0, 1, 2], ['n + 1', 'n + 1', 'n + 1'], ['+= qiymatni oshirish uchun ishlatiladi.', '+= is used to increase the value.', '+= используется для увеличения значения.']),
        BUILD(['n qiymatini bittaga kamaytiring.', 'Decrease n by one.', 'Уменьшите n на единицу.'], ['n', ' -= ', '1', ' += '], [0, 1, 2], ['n - 1', 'n - 1', 'n - 1'], ['-= qiymatni kamaytiradi.', '-= decreases the value.', '-= уменьшает значение.']),
        FIX(['while sarlavhasidagi ikki nuqtani qo‘shing.', 'Add the missing colon to the while header.', 'Добавьте двоеточие в заголовок while.'], 'while n < 5\n    n += 1', 'while n < 5:\n    n += 1', ['Sikl sintaksisi to‘g‘ri', 'Loop syntax is correct', 'Синтаксис цикла верен'], ['while sarlavhasining oxirida ikki nuqta bo‘lishi kerak.', 'A while header must end with a colon.', 'Заголовок while должен заканчиваться двоеточием.']),
        FIX(['Qiymat o‘zgarishini qo‘shib, cheksiz siklni to‘xtating.', 'Update the counter to prevent an infinite loop.', 'Измените счётчик, чтобы избежать бесконечного цикла.'], 'n = 0\nwhile n < 3:\n    print(n)', 'n = 0\nwhile n < 3:\n    print(n)\n    n += 1', ['0\n1\n2', '0\n1\n2', '0\n1\n2'], ['n oshib borishi kerak, shunda shart oxirida False bo‘ladi.', 'n must increase so the condition eventually becomes False.', 'n должна увеличиваться, чтобы условие в итоге стало False.'])
      ]
    ),

    L(11, 3,
      ['break va continue', 'break and continue', 'break и continue'],
      ['Siklni to‘xtatish va aylanishni o‘tkazib yuborish', 'Stop a loop or skip an iteration', 'Остановка цикла и пропуск итерации'],
      THEORY(
        ['break sikldan darhol chiqadi. continue esa joriy aylanishning qolgan qismini o‘tkazib yuborib, keyingi aylanishga o‘tadi.', 'break exits a loop immediately. continue skips the rest of the current iteration and moves to the next one.', 'break немедленно завершает цикл. continue пропускает оставшуюся часть текущей итерации и переходит к следующей.'],
        'for n in range(5):\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print(n)',
        [
          ['n 2 bo‘lganda continue print() ni o‘tkazib yuboradi.', 'When n is 2, continue skips print().', 'При n равном 2 оператор continue пропускает print().'],
          ['n 4 bo‘lganda break siklni tugatadi.', 'When n is 4, break ends the loop.', 'При n равном 4 оператор break завершает цикл.'],
          ['Natijada 0, 1 va 3 chiqariladi.', 'The output is 0, 1 and 3.', 'В результате выводятся 0, 1 и 3.']
        ],
        [
          ['break va continue faqat sikl ichida ishlatiladi.', 'break and continue are used inside loops.', 'break и continue используются внутри циклов.'],
          ['continue siklni to‘liq tugatmaydi.', 'continue does not exit the whole loop.', 'continue не завершает весь цикл.']
        ],
        ['break — sikldan chiqish; continue — keyingi aylanishga o‘tish.', 'break exits the loop; continue skips to the next iteration.', 'break завершает цикл; continue переходит к следующей итерации.'],
        'for n in range(5):\n    if n == 3:\n        break\n    print(n)',
        ['0\n1\n2', '0\n1\n2', '0\n1\n2']
      ),
      [
        MC(['break nima qiladi?', 'What does break do?', 'Что делает break?'], '', [['Joriy aylanishni o‘tkazadi', 'Sikldan chiqadi', 'Qiymatni oshiradi'], ['Skips current iteration', 'Exits the loop', 'Increases a value'], ['Пропускает итерацию', 'Выходит из цикла', 'Увеличивает значение']], 1, ['Sikldan chiqadi', 'Exits the loop', 'Выходит из цикла'], ['break sikl bajarilishini to‘xtatadi.', 'break stops loop execution.', 'break останавливает выполнение цикла.']),
        MC(['continue nima qiladi?', 'What does continue do?', 'Что делает continue?'], '', [['Keyingi aylanishga o‘tadi', 'Butun dasturni tugatadi', 'Siklni qayta nomlaydi'], ['Moves to next iteration', 'Ends the whole program', 'Renames the loop'], ['Переходит к следующей итерации', 'Завершает программу', 'Переименовывает цикл']], 0, ['Keyingi aylanish', 'Next iteration', 'Следующая итерация'], ['continue joriy aylanishning qolgan qismini tashlab ketadi.', 'continue skips the rest of the current iteration.', 'continue пропускает остаток текущей итерации.']),
        MC(['Ushbu kod natijasi nima?', 'What is the output of this code?', 'Что выведет этот код?'], 'for n in range(4):\n    if n == 2:\n        break\n    print(n)', [['0 1', '0 1 2 3', '2 3'], ['0 1', '0 1 2 3', '2 3'], ['0 1', '0 1 2 3', '2 3']], 0, ['0\n1', '0\n1', '0\n1'], ['n 2 bo‘lganda break ishlaydi, shuning uchun 2 chiqarilmaydi.', 'break runs when n is 2, so 2 is not printed.', 'break срабатывает при n равном 2, поэтому 2 не выводится.']),
        BUILD(['n 5 ga teng bo‘lsa sikldan chiqish shartini yig‘ing.', 'Build a condition that exits the loop when n is 5.', 'Соберите условие выхода из цикла при n равном 5.'], ['if ', 'n', ' == ', '5', ':', 'while'], [0, 1, 2, 3, 4], ['n == 5', 'n == 5', 'n == 5'], ['Shart bajarilganda keyingi qatorda break yoziladi.', 'When this condition is true, put break on the next indented line.', 'Когда условие истинно, на следующей строке с отступом пишется break.']),
        BUILD(['Siklning joriy aylanishini tashlab ketish buyrug‘ini yozing.', 'Write the statement that skips the current loop iteration.', 'Напишите команду пропуска текущей итерации.'], ['continue', 'break', 'return'], [0], ['Keyingi aylanish', 'Next iteration', 'Следующая итерация'], ['continue keyingi aylanishga o‘tadi.', 'continue moves to the next iteration.', 'continue переходит к следующей итерации.']),
        BUILD(['Siklni yakunlash buyrug‘ini yozing.', 'Write the statement that ends the loop.', 'Напишите команду завершения цикла.'], ['break', 'continue', 'pass'], [0], ['Sikl tugadi', 'Loop ended', 'Цикл завершён'], ['break sikldan chiqadi.', 'break exits the loop.', 'break выходит из цикла.']),
        FIX(['continue kalit so‘zini to‘g‘rilang.', 'Correct the continue keyword.', 'Исправьте ключевое слово continue.'], 'for x in range(3):\n    contine', 'for x in range(3):\n    continue', ['Keyingi aylanish', 'Next iteration', 'Следующая итерация'], ['Kalit so‘z continue shaklida yoziladi.', 'The keyword is spelled continue.', 'Ключевое слово пишется continue.']),
        FIX(['break noto‘g‘ri joylashgan. Uni if blokiga kiriting.', 'Indent break inside the if block.', 'Поместите break внутрь блока if с отступом.'], 'for x in range(3):\n    if x == 1:\n    break', 'for x in range(3):\n    if x == 1:\n        break', ['0', '0', '0'], ['break if shartining ichida bo‘lishi uchun yana bir daraja chekinadi.', 'Indent break one more level so it is inside the if block.', 'Добавьте ещё один уровень отступа, чтобы break находился внутри if.'])
      ]
    ),

    L(12, 3,
      ['Ichma-ich sikllar', 'Nested loops', 'Вложенные циклы'],
      ['Sikl ichida yana bir sikl ishlatish', 'Run one loop inside another', 'Использование цикла внутри другого цикла'],
      THEORY(
        ['Ichma-ich siklda tashqi siklning har bir aylanishi ichki siklni to‘liq bajaradi. Bu jadval, koordinata va kombinatsiyalar bilan ishlashda foydali.', 'In a nested loop, each outer iteration runs the entire inner loop. This is useful for grids, coordinates and combinations.', 'Во вложенном цикле каждая итерация внешнего цикла полностью выполняет внутренний. Это удобно для таблиц, координат и комбинаций.'],
        'for qator in range(2):\n    for ustun in range(3):\n        print(qator, ustun)',
        [
          ['Tashqi sikl qator qiymatini boshqaradi.', 'The outer loop controls the row value.', 'Внешний цикл управляет номером строки.'],
          ['Har bir qator uchun ichki sikl ustunlarni sanaydi.', 'For each row, the inner loop counts columns.', 'Для каждой строки внутренний цикл считает столбцы.'],
          ['Ichki blok tashqi blokdan ko‘proq chekinishga ega.', 'The inner block has one more indentation level.', 'Внутренний блок имеет ещё один уровень отступа.']
        ],
        [
          ['Ichki siklni tashqi sikl bilan bir xil chekinishda yozmang.', 'Do not align the inner loop with the outer loop.', 'Не выравнивайте внутренний цикл по уровню внешнего.'],
          ['range() chegarasini hisoblang: yakun qiymati kirmaydi.', 'Remember that range() excludes its stop value.', 'Помните, что range() не включает конечное значение.']
        ],
        ['Tashqi for ichida yana bir for yozilsa, ichma-ich sikl hosil bo‘ladi.', 'A for loop inside another for loop creates a nested loop.', 'Цикл for внутри другого for образует вложенный цикл.'],
        'for i in range(2):\n    for j in range(2):\n        print("*")',
        ['*\n*\n*\n*', '*\n*\n*\n*', '*\n*\n*\n*']
      ),
      [
        MC(['Tashqi sikl 2 marta, ichki 3 marta ishlasa print necha marta bajariladi?', 'If the outer loop runs 2 times and the inner loop 3 times, how often does print run?', 'Если внешний цикл выполняется 2 раза, а внутренний 3 раза, сколько раз выполнится print?'], '', [['5', '6', '9'], ['5', '6', '9'], ['5', '6', '9']], 1, ['6 marta', '6 times', '6 раз'], ['Har bir tashqi aylanishda ichki sikl 3 marta bajariladi: 2 × 3 = 6.', 'The inner loop runs 3 times for each of 2 outer iterations: 2 × 3 = 6.', 'Внутренний цикл выполняется 3 раза для каждой из 2 внешних итераций: 2 × 3 = 6.']),
        MC(['Ichki sikl qachon boshlanadi?', 'When does the inner loop start?', 'Когда начинается внутренний цикл?'], '', [['Dastur oxirida', 'Har bir tashqi aylanishda', 'Faqat birinchi qatorda'], ['During every outer iteration', 'Only at program end', 'Only on the first line'], ['При каждой внешней итерации', 'В конце программы', 'Только в первой строке']], 0, ['Har bir tashqi aylanishda', 'During every outer iteration', 'При каждой внешней итерации'], ['Tashqi sikl har aylanganda ichki sikl boshidan bajariladi.', 'The inner loop starts over for every outer iteration.', 'Внутренний цикл запускается заново при каждой внешней итерации.']),
        MC(['Ichki sikl tanasining chekinishi qanday bo‘lishi kerak?', 'How should the inner loop body be indented?', 'Как должен быть оформлен отступ тела внутреннего цикла?'], '', [['Tashqi bilan bir xil', 'Bir daraja ko‘proq', 'Chekinish kerak emas'], ['Same as outer loop', 'One level deeper', 'No indentation needed'], ['Как у внешнего цикла', 'На один уровень глубже', 'Отступ не нужен']], 1, ['Bir daraja ko‘proq', 'One level deeper', 'На один уровень глубже'], ['Ichki sikl ichidagi kod bir daraja ko‘proq suriladi.', 'The inner loop body is indented one additional level.', 'Тело внутреннего цикла имеет дополнительный уровень отступа.']),
        BUILD(['Ikki marta takrorlanadigan tashqi sikl sarlavhasini yig‘ing.', 'Build an outer loop header that repeats twice.', 'Соберите заголовок внешнего цикла на два повторения.'], ['for ', 'i', ' in ', 'range(2)', ':', 'while'], [0, 1, 2, 3, 4], ['Tashqi sikl tayyor', 'Outer loop ready', 'Внешний цикл готов'], ['Tashqi sikl 0 va 1 qiymatlarini oladi.', 'The outer loop receives values 0 and 1.', 'Внешний цикл получает значения 0 и 1.']),
        BUILD(['Ichki sikl sarlavhasini 3 marta takrorlanadigan qiling.', 'Build an inner loop header with three iterations.', 'Соберите заголовок внутреннего цикла на три повторения.'], ['for ', 'j', ' in ', 'range(3)', ':', 'if'], [0, 1, 2, 3, 4], ['Ichki sikl 3 marta', 'Inner loop runs 3 times', 'Внутренний цикл — 3 раза'], ['Ichki sikl uchun ham for va range() ishlatiladi.', 'The inner loop also uses for and range().', 'Для внутреннего цикла также используются for и range().']),
        BUILD(['Ikki sikl ichida yulduzcha chiqarish buyrug‘ini yig‘ing.', 'Assemble a print statement for an asterisk inside two loops.', 'Соберите команду вывода звёздочки внутри двух циклов.'], ['print(', '"*"', ')', 'range('], [0, 1, 2], ['*', '*', '*'], ['print("*") matn ko‘rinishidagi yulduzchani chiqaradi.', 'print("*") displays an asterisk as text.', 'print("*") выводит звёздочку как текст.']),
        FIX(['Ichki siklga yana bir daraja chekinish bering.', 'Indent the inner loop one more level.', 'Добавьте ещё один уровень отступа внутреннему циклу.'], 'for i in range(2):\nfor j in range(3):\n    print(i, j)', 'for i in range(2):\n    for j in range(3):\n        print(i, j)', ['6 juftlik', '6 pairs', '6 пар'], ['Ichki for tashqi for ichida bo‘lishi kerak.', 'The inner for must be inside the outer for.', 'Внутренний for должен находиться внутри внешнего for.']),
        FIX(['print qatorini ichki sikl ichiga joylashtiring.', 'Move print into the inner loop body.', 'Поместите print внутрь тела внутреннего цикла.'], 'for i in range(2):\n    for j in range(2):\n    print(i, j)', 'for i in range(2):\n    for j in range(2):\n        print(i, j)', ['4 qator', '4 lines', '4 строки'], ['print ikkala sikl ichida bajarilishi uchun ikki daraja chekinadi.', 'Indent print twice so it belongs to both loops.', 'Добавьте два уровня отступа, чтобы print находился внутри обоих циклов.'])
      ]
    ),


    L(13, 4,
      ['Ro‘yxatlar (list)', 'Lists', 'Списки'],
      ['Bir nechta qiymatni tartibli saqlash', 'Store multiple values in order', 'Хранение нескольких значений в порядке'],
      THEORY(
        ['List — bir nechta qiymatni bitta nom ostida tartibli saqlaydigan o‘zgaruvchan to‘plam. Elementlarga 0 dan boshlanadigan indeks orqali murojaat qilinadi.', 'A list is a mutable ordered collection that stores multiple values under one name. Items are accessed with zero-based indexes.', 'Список — изменяемая упорядоченная коллекция значений под одним именем. Доступ к элементам выполняется по индексам, начиная с нуля.'],
        'mevalar = ["olma", "anor", "uzum"]\nprint(mevalar[0])',
        [['Kvadrat qavslar list yaratadi.', 'Square brackets create a list.', 'Квадратные скобки создают список.'], ['Birinchi element indeksi 0.', 'The first item has index 0.', 'Индекс первого элемента равен 0.'], ['List ichida turli ma’lumot turlari bo‘lishi mumkin.', 'A list can contain different data types.', 'Список может содержать разные типы данных.']],
        [['Mavjud bo‘lmagan indeksni tanlamang.', 'Do not access an index that does not exist.', 'Не обращайтесь к несуществующему индексу.'], ['Elementlar sonini len() bilan tekshiring.', 'Use len() to check the number of items.', 'Используйте len() для подсчёта элементов.']],
        ['List qiymatlari [ ] ichida vergul bilan yoziladi; indekslash 0 dan boshlanadi.', 'List values go inside [ ] separated by commas; indexing starts at 0.', 'Значения списка записываются в [ ] через запятую; индексация начинается с 0.'],
        'baholar = [5, 4, 5]\nprint(baholar[1])', ['4', '4', '4']),
      [
        MC(['Qaysi yozuv list yaratadi?', 'Which expression creates a list?', 'Какое выражение создаёт список?'], '', [['(1, 2)', '[1, 2]', '{1: 2}'], ['(1, 2)', '[1, 2]', '{1: 2}'], ['(1, 2)', '[1, 2]', '{1: 2}']], 1, ['[1, 2]', '[1, 2]', '[1, 2]'], ['List kvadrat qavslar bilan yaratiladi.', 'A list is created with square brackets.', 'Список создаётся квадратными скобками.']),
        MC(['meva[1] qanday qiymatni oladi?', 'What value does meva[1] return?', 'Какое значение вернёт meva[1]?'], 'meva = ["olma", "anor", "uzum"]', [['olma', 'anor', 'uzum'], ['apple', 'pomegranate', 'grape'], ['яблоко', 'гранат', 'виноград']], 1, ['anor', 'pomegranate', 'гранат'], ['Indeks 1 ikkinchi elementni bildiradi.', 'Index 1 refers to the second item.', 'Индекс 1 указывает на второй элемент.']),
        MC(['List uzunligini topish uchun qaysi funksiya ishlatiladi?', 'Which function returns a list length?', 'Какая функция возвращает длину списка?'], '', [['count()', 'len()', 'size()'], ['count()', 'len()', 'size()'], ['count()', 'len()', 'size()']], 1, ['len()', 'len()', 'len()'], ['len(list) elementlar sonini qaytaradi.', 'len(list) returns the number of items.', 'len(list) возвращает количество элементов.']),
        BUILD(['Uchta rangdan iborat listni yig‘ing.', 'Assemble a list containing three colors.', 'Соберите список из трёх цветов.'], ['ranglar', ' = ', '[', '"oq"', ', ', '"yashil"', ', ', '"ko‘k"', ']', '(', ')'], [0,1,2,3,4,5,6,7,8], ['3 ta rang', '3 colors', '3 цвета'], ['Elementlar kvadrat qavs ichida vergul bilan ajratiladi.', 'Items are comma-separated inside square brackets.', 'Элементы разделяются запятыми внутри квадратных скобок.']),
        BUILD(['Listning birinchi elementini o‘qing.', 'Read the first item in a list.', 'Прочитайте первый элемент списка.'], ['print(', 'ranglar', '[', '0', ']', ')'], [0,1,2,3,4,5], ['oq', 'white', 'белый'], ['Birinchi elementning indeksi 0.', 'The first item uses index 0.', 'Индекс первого элемента — 0.']),
        BUILD(['List elementlari sonini hisoblang.', 'Count the items in a list.', 'Посчитайте количество элементов списка.'], ['print(', 'len(', 'ranglar', ')', ')'], [0,1,2,3,4], ['3', '3', '3'], ['len() list uzunligini qaytaradi.', 'len() returns the list length.', 'len() возвращает длину списка.']),
        FIX(['Listdagi qavs turini to‘g‘rilang.', 'Correct the list bracket type.', 'Исправьте тип скобок списка.'], 'sonlar = (2, 4, 6)', 'sonlar = [2, 4, 6]', ['List yaratildi', 'List created', 'Список создан'], ['List uchun kvadrat qavs ishlatiladi.', 'A list uses square brackets.', 'Для списка используются квадратные скобки.']),
        FIX(['Noto‘g‘ri indeksni birinchi element indeksiga almashtiring.', 'Replace the invalid index with the first item index.', 'Замените неверный индекс на индекс первого элемента.'], 'harflar = ["A", "B"]\nprint(harflar[2])', 'harflar = ["A", "B"]\nprint(harflar[0])', ['A', 'A', 'A'], ['Ikki elementli listda indekslar 0 va 1.', 'A two-item list has indexes 0 and 1.', 'В списке из двух элементов индексы 0 и 1.'])
      ]
    ),

    L(14, 4,
      ['List metodlari va kesimlar', 'List methods and slicing', 'Методы списков и срезы'],
      ['Element qo‘shish, o‘chirish va qismini olish', 'Add, remove and slice items', 'Добавление, удаление и извлечение элементов'],
      THEORY(
        ['List o‘zgaruvchan: append() oxiriga qo‘shadi, remove() qiymatni o‘chiradi, pop() elementni olib qaytaradi. Kesim listning bir qismini oladi.', 'Lists are mutable: append() adds at the end, remove() deletes a value, and pop() removes and returns an item. Slicing selects a portion.', 'Списки изменяемы: append() добавляет в конец, remove() удаляет значение, pop() удаляет и возвращает элемент. Срез выбирает часть списка.'],
        'sonlar = [2, 4]\nsonlar.append(6)\nqism = sonlar[0:2]',
        [['append(6) ro‘yxat oxiriga 6 qo‘shadi.', 'append(6) adds 6 to the end.', 'append(6) добавляет 6 в конец.'], ['[0:2] indeks 0 va 1 ni oladi.', '[0:2] selects indexes 0 and 1.', '[0:2] выбирает индексы 0 и 1.'], ['Kesimning oxirgi chegarasi kiritilmaydi.', 'The slice stop index is excluded.', 'Конечная граница среза не включается.']],
        [['remove() topilmagan qiymat uchun xato beradi.', 'remove() raises an error if the value is absent.', 'remove() вызывает ошибку, если значения нет.'], ['pop() indeks bilan ishlaydi, qiymat bilan emas.', 'pop() works with an index, not a value.', 'pop() работает с индексом, а не со значением.']],
        ['append(x) qo‘shadi; remove(x) qiymatni o‘chiradi; list[a:b] a dan b gacha (b kirmaydi) oladi.', 'append(x) adds; remove(x) deletes a value; list[a:b] selects a through b−1.', 'append(x) добавляет; remove(x) удаляет значение; list[a:b] выбирает элементы от a до b−1.'],
        'kunlar = ["Du", "Se", "Ch"]\nprint(kunlar[1:3])', ['[\'Se\', \'Ch\']', '[\'Se\', \'Ch\']', '[\'Se\', \'Ch\']']),
      [
        MC(['Qaysi metod list oxiriga element qo‘shadi?', 'Which method appends an item to a list?', 'Какой метод добавляет элемент в конец списка?'], '', [['append()', 'remove()', 'clear()'], ['append()', 'remove()', 'clear()'], ['append()', 'remove()', 'clear()']], 0, ['append()', 'append()', 'append()'], ['append() yangi elementni oxiriga qo‘shadi.', 'append() adds a new item at the end.', 'append() добавляет новый элемент в конец.']),
        MC(['[1, 2, 3][0:2] natijasi nima?', 'What is the result of [1, 2, 3][0:2]?', 'Каков результат [1, 2, 3][0:2]?'], '', [['[1, 2]', '[1, 2, 3]', '[2, 3]'], ['[1, 2]', '[1, 2, 3]', '[2, 3]'], ['[1, 2]', '[1, 2, 3]', '[2, 3]']], 0, ['[1, 2]', '[1, 2]', '[1, 2]'], ['Oxirgi indeks 2 kesimga kirmaydi.', 'The stop index 2 is excluded.', 'Конечный индекс 2 не включается.']),
        MC(['Listni bo‘shatish uchun qaysi metod ishlaydi?', 'Which method empties a list?', 'Какой метод очищает список?'], '', [['clear()', 'append()', 'sort()'], ['clear()', 'append()', 'sort()'], ['clear()', 'append()', 'sort()']], 0, ['clear()', 'clear()', 'clear()'], ['clear() barcha elementlarni olib tashlaydi.', 'clear() removes all items.', 'clear() удаляет все элементы.']),
        BUILD(['Listga yangi qiymat qo‘shish chaqirig‘ini yig‘ing.', 'Build a call that adds a new value to a list.', 'Соберите вызов для добавления значения в список.'], ['sonlar', '.', 'append', '(', '8', ')'], [0,1,2,3,4,5], ['8 qo‘shildi', '8 added', '8 добавлено'], ['append() metodiga qo‘shiladigan qiymat beriladi.', 'Pass the value to append().', 'Передайте значение в append().']),
        BUILD(['Listning oxirgi elementini olib tashlang.', 'Remove the last item from a list.', 'Удалите последний элемент списка.'], ['sonlar', '.', 'pop', '(', ')'], [0,1,2,3,4], ['Oxirgi element olib tashlandi', 'Last item removed', 'Последний элемент удалён'], ['Argumentsiz pop() oxirgi elementni oladi.', 'pop() without an argument removes the last item.', 'pop() без аргумента удаляет последний элемент.']),
        BUILD(['Listning 1-indeksdan 3-indeksgacha kesimini oling.', 'Slice a list from index 1 up to index 3.', 'Получите срез списка от индекса 1 до 3.'], ['qism', ' = ', 'sonlar', '[', '1', ':', '3', ']'], [0,1,2,3,4,5,6,7], ['Ikki elementli kesim', 'Two-item slice', 'Срез из двух элементов'], ['Oxirgi chegara 3 natijaga kirmaydi.', 'The stop index 3 is not included.', 'Индекс 3 не включается в результат.']),
        FIX(['append metodining qavslarini to‘g‘rilang.', 'Fix the append method call parentheses.', 'Исправьте скобки вызова append.'], 'sonlar.append 9', 'sonlar.append(9)', ['9 qo‘shildi', '9 added', '9 добавлено'], ['Metod chaqiruvida argument qavs ichida yoziladi.', 'Method arguments go inside parentheses.', 'Аргументы метода записываются в круглых скобках.']),
        FIX(['Kesimdagi nuqtali vergulni ikki nuqtaga almashtiring.', 'Replace the semicolon in the slice with a colon.', 'Замените точку с запятой в срезе двоеточием.'], 'qism = sonlar[1;3]', 'qism = sonlar[1:3]', ['Kesim olindi', 'Slice selected', 'Срез получен'], ['Python kesimida start va stop orasida : ishlatiladi.', 'Python slicing uses : between start and stop.', 'В срезе Python между началом и концом ставится двоеточие.'])
      ]
    ),

    L(15, 4,
      ['Tuple va set', 'Tuples and sets', 'Кортежи и множества'],
      ['O‘zgarmas ketma-ketlik va takrorlanmas qiymatlar', 'Immutable sequences and unique values', 'Неизменяемые последовательности и уникальные значения'],
      THEORY(
        ['Tuple tartibli, lekin o‘zgarmas ketma-ketlik. Set esa takroriy qiymatlarni saqlamaydi va indeks tartibiga tayanmaydi.', 'A tuple is ordered but immutable. A set stores unique values and does not rely on index order.', 'Кортеж упорядочен, но неизменяем. Множество хранит уникальные значения и не использует индексы.'],
        'koordinata = (41.3, 69.2)\nraqamlar = {1, 2, 2, 3}\nprint(raqamlar)',
        [['Tuple ko‘pincha ( ) bilan yoziladi.', 'A tuple is commonly written with ( ).', 'Кортеж обычно записывается в ( ).'], ['Set takroriy 2 qiymatini bittaga qisqartiradi.', 'A set keeps only one copy of the repeated 2.', 'Множество оставляет только одну копию повторяющейся 2.'], ['Bir elementli tuple uchun vergul kerak.', 'A one-item tuple requires a comma.', 'Для кортежа из одного элемента нужна запятая.']],
        [['Tuple elementini indeks orqali almashtirib bo‘lmaydi.', 'You cannot replace a tuple item by index.', 'Нельзя заменить элемент кортежа по индексу.'], ['Bo‘sh set {} emas, set() bilan yaratiladi.', 'An empty set is created with set(), not {}.', 'Пустое множество создаётся через set(), а не {}.']],
        ['Tuple: (a, b); set: {a, b}. Set takroriy qiymatlarni olib tashlaydi.', 'Tuple: (a, b); set: {a, b}. A set removes duplicates.', 'Кортеж: (a, b); множество: {a, b}. Множество удаляет дубликаты.'],
        'juft = (4, 8)\nunikal = set([1, 1, 2])\nprint(len(unikal))', ['2', '2', '2']),
      [
        MC(['Tuple qaysi xususiyatga ega?', 'Which property describes a tuple?', 'Какое свойство описывает кортеж?'], '', [['O‘zgarmas', 'Har doim tartibsiz', 'Faqat matn'], ['Immutable', 'Always unordered', 'Text only'], ['Неизменяемый', 'Всегда неупорядоченный', 'Только текст']], 0, ['O‘zgarmas', 'Immutable', 'Неизменяемый'], ['Tuple yaratilgandan keyin uning elementlari almashtirilmaydi.', 'Tuple items cannot be changed after creation.', 'Элементы кортежа нельзя изменить после создания.']),
        MC(['{1, 1, 2, 3} setida nechta qiymat qoladi?', 'How many values remain in {1, 1, 2, 3}?', 'Сколько значений останется в {1, 1, 2, 3}?'], '', [['4', '3', '2'], ['4', '3', '2'], ['4', '3', '2']], 1, ['3', '3', '3'], ['Set takrorlangan 1 qiymatini bir marta saqlaydi.', 'A set stores the repeated value 1 only once.', 'Множество хранит повторяющееся значение 1 только один раз.']),
        MC(['Bo‘sh set qanday yaratiladi?', 'How do you create an empty set?', 'Как создать пустое множество?'], '', [['{}', 'set()', '[]'], ['{}', 'set()', '[]'], ['{}', 'set()', '[]']], 1, ['set()', 'set()', 'set()'], ['{} bo‘sh lug‘at; set() bo‘sh to‘plam yaratadi.', '{} is an empty dictionary; set() creates an empty set.', '{} — пустой словарь; set() создаёт пустое множество.']),
        BUILD(['Ikki koordinatali tuple yarating.', 'Create a tuple with two coordinates.', 'Создайте кортеж из двух координат.'], ['nuqta', ' = ', '(', '3', ', ', '7', ')'], [0,1,2,3,4,5,6], ['(3, 7)', '(3, 7)', '(3, 7)'], ['Tuple qiymatlari qavs va vergul bilan ajratiladi.', 'Tuple values are separated by commas inside parentheses.', 'Значения кортежа разделяются запятыми в круглых скобках.']),
        BUILD(['Takrorlanmas sonlar to‘plamini yarating.', 'Create a set of unique numbers.', 'Создайте множество уникальных чисел.'], ['unikal', ' = ', '{', '2', ', ', '4', ', ', '6', '}'], [0,1,2,3,4,5,6,7,8], ['{2, 4, 6}', '{2, 4, 6}', '{2, 4, 6}'], ['Set figurali qavslar ichida yoziladi.', 'A set is written inside curly braces.', 'Множество записывается в фигурных скобках.']),
        BUILD(['Setga 8 qiymatini qo‘shing.', 'Add the value 8 to a set.', 'Добавьте значение 8 во множество.'], ['unikal', '.', 'add', '(', '8', ')'], [0,1,2,3,4,5], ['8 qo‘shildi', '8 added', '8 добавлено'], ['set.add() yangi unikal qiymat qo‘shadi.', 'set.add() adds a unique value.', 'set.add() добавляет уникальное значение.']),
        FIX(['Tupledagi elementni vergul bilan ajrating.', 'Separate the tuple items with a comma.', 'Разделите элементы кортежа запятой.'], 'rang = ("oq" "yashil")', 'rang = ("oq", "yashil")', ['Tuple tuzatildi', 'Tuple fixed', 'Кортеж исправлен'], ['Tuple elementlari vergul bilan ajratiladi.', 'Tuple items are separated by commas.', 'Элементы кортежа разделяются запятыми.']),
        FIX(['Set metodini add deb to‘g‘rilang.', 'Correct the set method to add.', 'Исправьте метод множества на add.'], 'sonlar.append(9)', 'sonlar.add(9)', ['Qiymat qo‘shildi', 'Value added', 'Значение добавлено'], ['Set uchun add(), list uchun append() ishlatiladi.', 'Use add() for sets and append() for lists.', 'Для множеств используется add(), для списков — append().'])
      ]
    ),

    L(16, 4,
      ['Lug‘atlar (dict)', 'Dictionaries', 'Словари'],
      ['Kalit va qiymat juftliklari bilan ishlash', 'Work with key-value pairs', 'Работа с парами ключ-значение'],
      THEORY(
        ['Dictionary ma’lumotni kalit:qiymat juftligi ko‘rinishida saqlaydi. Kalit orqali qiymatni topish, yangilash yoki yangi juftlik qo‘shish mumkin.', 'A dictionary stores data as key:value pairs. Use a key to read or update a value and to add new pairs.', 'Словарь хранит данные в виде пар ключ:значение. По ключу можно получить, изменить или добавить значение.'],
        'talaba = {"ism": "Ali", "kurs": 2}\nprint(talaba["ism"])',
        [['Kalitlar odatda unikal bo‘ladi.', 'Keys are usually unique.', 'Ключи обычно уникальны.'], ['Qiymatga lug‘at[key] orqali murojaat qilinadi.', 'Access a value with dict[key].', 'Значение получают через dict[key].'], ['items() kalit va qiymatlarni juftlab beradi.', 'items() provides key-value pairs.', 'items() возвращает пары ключ-значение.']],
        [['Mavjud bo‘lmagan kalit dict[key] bilan xato berishi mumkin.', 'A missing key can cause an error with dict[key].', 'Отсутствующий ключ может вызвать ошибку при dict[key].'], ['Kalit va qiymat orasida : bo‘ladi.', 'Use : between a key and its value.', 'Между ключом и значением ставится : .']],
        ['Lug‘at {kalit: qiymat} ko‘rinishida yoziladi; qiymatga kalit bilan murojaat qiling.', 'Write a dictionary as {key: value}; access values by key.', 'Словарь записывается как {ключ: значение}; обращайтесь к значению по ключу.'],
        'shahar = {"nom": "Samarqand"}\nshahar["yil"] = 2026\nprint(shahar["nom"])', ['Samarqand', 'Samarkand', 'Самарканд']),
      [
        MC(['Dictionary ma’lumoti qanday tuziladi?', 'How is dictionary data structured?', 'Как устроены данные словаря?'], '', [['Indeks va element', 'Kalit va qiymat', 'Faqat indeks'], ['Index and item', 'Key and value', 'Index only'], ['Индекс и элемент', 'Ключ и значение', 'Только индекс']], 1, ['Kalit va qiymat', 'Key and value', 'Ключ и значение'], ['Har bir yozuv kalit va qiymat juftligidan iborat.', 'Each entry is a key-value pair.', 'Каждая запись состоит из пары ключ-значение.']),
        MC(['d["rang"] qanday qiymatni qaytaradi?', 'What does d["rang"] return?', 'Что вернёт d["rang"]?'], 'd = {"rang": "yashil"}', [['rang', 'yashil', 'd'], ['rang', 'green', 'd'], ['rang', 'зелёный', 'd']], 1, ['yashil', 'green', 'зелёный'], ['Kalit "rang" qiymati "yashil" ga bog‘langan.', 'The key "rang" maps to "yashil".', 'Ключ "rang" связан со значением "yashil".']),
        MC(['Lug‘atning kalit-qiymat juftliklarini qaysi metod beradi?', 'Which method returns key-value pairs?', 'Какой метод возвращает пары ключ-значение?'], '', [['keys()', 'values()', 'items()'], ['keys()', 'values()', 'items()'], ['keys()', 'values()', 'items()']], 2, ['items()', 'items()', 'items()'], ['items() har bir juftlikni qaytaradi.', 'items() returns each pair.', 'items() возвращает каждую пару.']),
        BUILD(['Ism va yoshli lug‘at yarating.', 'Create a dictionary with name and age.', 'Создайте словарь с именем и возрастом.'], ['odam', ' = ', '{', '"ism"', ': ', '"Ali"', ', ', '"yosh"', ': ', '16', '}'], [0,1,2,3,4,5,6,7,8,9,10], ['Lug‘at yaratildi', 'Dictionary created', 'Словарь создан'], ['Kalit-qiymat juftlari vergul bilan ajratiladi.', 'Key-value pairs are comma-separated.', 'Пары ключ-значение разделяются запятыми.']),
        BUILD(['Lug‘atdan ism qiymatini o‘qing.', 'Read the name value from a dictionary.', 'Прочитайте имя из словаря.'], ['print(', 'odam', '[', '"ism"', ']', ')'], [0,1,2,3,4,5], ['Ali', 'Ali', 'Али'], ['Qiymatga kalit orqali murojaat qilinadi.', 'Access the value through its key.', 'Доступ к значению выполняется по ключу.']),
        BUILD(['Lug‘atga shahar kalitini qo‘shing.', 'Add a city key to the dictionary.', 'Добавьте ключ city в словарь.'], ['odam', '[', '"shahar"', ']', ' = ', '"Buxoro"'], [0,1,2,3,4,5], ['shahar qo‘shildi', 'city added', 'city добавлен'], ['Yangi kalitga qiymat biriktirish yangi juftlik yaratadi.', 'Assigning a value to a new key creates a new pair.', 'Присваивание значения новому ключу создаёт новую пару.']),
        FIX(['Kalit va qiymat orasidagi tenglik belgisini ikki nuqtaga almashtiring.', 'Replace the equals sign between key and value with a colon.', 'Замените знак равенства между ключом и значением на двоеточие.'], 'rang = {"asosiy" = "yashil"}', 'rang = {"asosiy": "yashil"}', ['Lug‘at to‘g‘ri', 'Dictionary is valid', 'Словарь верен'], ['Dictionary literal ichida : ishlatiladi.', 'A dictionary literal uses : between key and value.', 'В литерале словаря между ключом и значением используется : .']),
        FIX(['Qiymatni indeks emas, matnli kalit bilan o‘qing.', 'Read the value using its string key, not an index.', 'Прочитайте значение по строковому ключу, а не по индексу.'], 'print(odam[0])', 'print(odam["ism"])', ['Ali', 'Ali', 'Али'], ['Dictionary indeks bilan emas, kalit bilan murojaatni qo‘llaydi.', 'Dictionaries are accessed by keys rather than list indexes.', 'К словарям обращаются по ключам, а не по индексам списка.'])
      ]
    ),

    L(17, 5,
      ['Funksiyalar', 'Functions', 'Функции'],
      ['Qayta ishlatiladigan kod bloklarini yaratish', 'Create reusable blocks of code', 'Создание повторно используемых блоков кода'],
      THEORY(
        ['Funksiya nomlangan kod bloki. def bilan aniqlanadi va chaqirilganda bajariladi. Parametrlar funksiya ichiga tashqaridan qiymat uzatadi.', 'A function is a named block of code. Define it with def; it runs when called. Parameters let callers pass values in.', 'Функция — именованный блок кода. Она определяется через def и выполняется при вызове. Параметры передают значения внутрь.'],
        'def salom(ism):\n    print("Salom, " + ism)\n\nsalom("Ali")',
        [['def funksiya ta’rifini boshlaydi.', 'def begins a function definition.', 'def начинает определение функции.'], ['ism parametr bo‘lib, chaqiruvda qiymat oladi.', 'ism is a parameter that receives a value at call time.', 'ism — параметр, который получает значение при вызове.'], ['Funksiya nomidan keyin qavs va ikki nuqta yoziladi.', 'Put parentheses and a colon after the function name.', 'После имени функции ставятся скобки и двоеточие.']],
        [['Funksiyani aniqlash uni avtomatik chaqirmaydi.', 'Defining a function does not call it.', 'Определение функции не вызывает её автоматически.'], ['Funksiya tanasi chekinish bilan yoziladi.', 'Indent the function body.', 'Тело функции записывается с отступом.']],
        ['Funksiya: def nom(parametr):; tanasi chekinadi; ishga tushirish uchun nom() bilan chaqiring.', 'Function: def name(parameter):; indent the body; call it with name().', 'Функция: def имя(параметр):; тело с отступом; вызов — имя().'],
        'def kvadrat(x):\n    return x * x\n\nprint(kvadrat(4))', ['16', '16', '16']),
      [
        MC(['Funksiya qaysi kalit so‘z bilan aniqlanadi?', 'Which keyword defines a function?', 'Какое ключевое слово определяет функцию?'], '', [['func', 'def', 'function'], ['func', 'def', 'function'], ['func', 'def', 'function']], 1, ['def', 'def', 'def'], ['Python funksiya ta’rifi def bilan boshlanadi.', 'Python function definitions start with def.', 'Определение функции в Python начинается с def.']),
        MC(['salom() chaqiruvi qachon ishlaydi?', 'When does salom() execute?', 'Когда выполняется вызов salom()?'], 'def salom():\n    print("Salom")', [['Funksiya chaqirilganda', 'Fayl ochilganda har doim', 'Hech qachon'], ['When the function is called', 'Whenever the file opens', 'Never'], ['При вызове функции', 'Всегда при открытии файла', 'Никогда']], 0, ['Chaqirilganda', 'When called', 'При вызове'], ['Funksiya tanasi chaqiruv paytida bajariladi.', 'The function body runs when called.', 'Тело функции выполняется при вызове.']),
        MC(['Quyidagi funksiya qaysi parametrni qabul qiladi?', 'Which parameter does this function accept?', 'Какой параметр принимает функция?'], 'def ikki(x):\n    return x * 2', [['ikki', 'x', 'return'], ['ikki', 'x', 'return'], ['ikki', 'x', 'return']], 1, ['x', 'x', 'x'], ['Qavs ichidagi x parametr hisoblanadi.', 'The x inside parentheses is the parameter.', 'x в круглых скобках — параметр.']),
        BUILD(['ikki nomli parametrli funksiya sarlavhasini tuzing.', 'Build a function header with one parameter.', 'Соберите заголовок функции с одним параметром.'], ['def ', 'ikki', '(', 'x', ')', ':'], [0,1,2,3,4,5], ['Funksiya aniqlandi', 'Function defined', 'Функция определена'], ['def, nom, parametr va : ketma-ketligi saqlanadi.', 'Keep the order def, name, parameter and colon.', 'Соблюдайте порядок def, имя, параметр и двоеточие.']),
        BUILD(['Funksiyani 5 qiymati bilan chaqiring.', 'Call the function with value 5.', 'Вызовите функцию со значением 5.'], ['ikki', '(', '5', ')'], [0,1,2,3], ['10', '10', '10'], ['Argument qavs ichida uzatiladi.', 'Pass the argument inside the parentheses.', 'Аргумент передаётся в круглых скобках.']),
        BUILD(['Funksiya ichida x ni chiqarish buyrug‘ini tuzing.', 'Build a print statement for x inside the function.', 'Соберите команду вывода x внутри функции.'], ['print(', 'x', ')'], [0,1,2], ['x qiymati', 'value of x', 'значение x'], ['Funksiya tanasi chekinish bilan yoziladi.', 'Indent the statement inside the function body.', 'Команда записывается с отступом внутри функции.']),
        FIX(['Funksiya sarlavhasiga def va ikki nuqtani qo‘shing.', 'Add def and a colon to the function header.', 'Добавьте def и двоеточие в заголовок функции.'], 'salom():\n    print("Salom")', 'def salom():\n    print("Salom")', ['Funksiya ta’rifi to‘g‘ri', 'Function definition is valid', 'Определение функции верно'], ['Funksiya sarlavhasi def bilan boshlanib : bilan tugaydi.', 'A function header starts with def and ends with :.', 'Заголовок функции начинается с def и заканчивается : .']),
        FIX(['Funksiya tanasiga to‘rt bo‘sh joy chekinish qo‘shing.', 'Indent the function body by four spaces.', 'Добавьте отступ в четыре пробела для тела функции.'], 'def salom():\nprint("Salom")', 'def salom():\n    print("Salom")', ['Salom', 'Hello', 'Привет'], ['Funksiya tanasi sarlavhadan ichkarida turishi kerak.', 'The function body must be indented under its header.', 'Тело функции должно иметь отступ относительно заголовка.'])
      ]
    ),

    L(18, 5,
      ['return, parametr va scope', 'Return, parameters and scope', 'Return, параметры и область видимости'],
      ['Natijani qaytarish va o‘zgaruvchilar doirasi', 'Return values and variable scope', 'Возврат значений и область видимости'],
      THEORY(
        ['return funksiya natijasini chaqirgan joyga qaytaradi va funksiyani yakunlaydi. Lokal o‘zgaruvchi funksiya ichida, global o‘zgaruvchi esa tashqarida yaratiladi.', 'return sends a result back to the caller and ends the function. Local variables live inside a function; global variables are defined outside it.', 'return возвращает результат вызывающему коду и завершает функцию. Локальная переменная существует внутри функции, глобальная — вне её.'],
        'def yigindi(a, b):\n    natija = a + b\n    return natija\n\nprint(yigindi(3, 4))',
        [['a va b — parametrlar.', 'a and b are parameters.', 'a и b — параметры.'], ['natija lokal o‘zgaruvchi.', 'natija is a local variable.', 'natija — локальная переменная.'], ['return natijani chaqiruvchiga beradi.', 'return gives the result to the caller.', 'return передаёт результат вызывающему коду.']],
        [['print() qiymatni ko‘rsatadi, return esa qaytaradi.', 'print() displays; return returns a value.', 'print() выводит, а return возвращает значение.'], ['return dan keyingi kod shu chaqiruvda bajarilmaydi.', 'Code after return does not run in that call.', 'Код после return не выполняется в этом вызове.']],
        ['Funksiya qiymati: return ifoda. Parametrlar qavsda; lokal nomlar funksiya ichida ko‘rinadi.', 'Return a value with return expression. Parameters go in parentheses; local names exist inside the function.', 'Возврат значения: return выражение. Параметры — в скобках; локальные имена видны внутри функции.'],
        'def ikki_baravar(n):\n    return n * 2\n\njavob = ikki_baravar(6)', ['12', '12', '12']),
      [
        MC(['return nima qiladi?', 'What does return do?', 'Что делает return?'], '', [['Faqat matn chiqaradi', 'Qiymatni qaytaradi', 'Siklni boshlaydi'], ['Only prints text', 'Returns a value', 'Starts a loop'], ['Только выводит текст', 'Возвращает значение', 'Запускает цикл']], 1, ['Qiymatni qaytaradi', 'Returns a value', 'Возвращает значение'], ['return funksiya natijasini chaqiruvchiga uzatadi.', 'return sends the function result to its caller.', 'return передаёт результат функции вызывающему коду.']),
        MC(['Funksiya ichida yaratilgan oddiy o‘zgaruvchi odatda qayerda ko‘rinadi?', 'Where is a normal variable created inside a function visible?', 'Где видна обычная переменная, созданная внутри функции?'], '', [['Faqat shu funksiya ichida', 'Butun loyihada', 'Faqat importda'], ['Only inside that function', 'Across the whole project', 'Only during import'], ['Только внутри этой функции', 'Во всём проекте', 'Только при импорте']], 0, ['Funksiya ichida', 'Inside the function', 'Внутри функции'], ['Bu lokal scope deb ataladi.', 'This is called local scope.', 'Это называется локальной областью видимости.']),
        MC(['return dan keyin shu blokdagi kod bajariladimi?', 'Does code after return in the same block run?', 'Выполняется ли код после return в том же блоке?'], 'def f():\n    return 3\n    print("X")', [['Ha', 'Yo‘q', 'Faqat loopda'], ['Yes', 'No', 'Only in a loop'], ['Да', 'Нет', 'Только в цикле']], 1, ['Yo‘q', 'No', 'Нет'], ['return funksiya bajarilishini tugatadi.', 'return ends function execution.', 'return завершает выполнение функции.']),
        BUILD(['Ikki qiymatni qaytaradigan return qatorini tuzing.', 'Build a return line that adds two values.', 'Соберите строку return для сложения двух значений.'], ['return ', 'a', ' + ', 'b'], [0,1,2,3], ['Yig‘indi qaytarildi', 'Sum returned', 'Сумма возвращена'], ['return ifodaning natijasini qaytaradi.', 'return returns the expression result.', 'return возвращает результат выражения.']),
        BUILD(['Funksiyani 3 va 4 argumentlari bilan chaqiring.', 'Call the function with arguments 3 and 4.', 'Вызовите функцию с аргументами 3 и 4.'], ['yigindi', '(', '3', ', ', '4', ')'], [0,1,2,3,4,5], ['7', '7', '7'], ['Argumentlar parametrlar tartibida uzatiladi.', 'Arguments are passed in parameter order.', 'Аргументы передаются в порядке параметров.']),
        BUILD(['Qaytgan qiymatni javob nomiga saqlang.', 'Store the returned value in javob.', 'Сохраните возвращённое значение в javob.'], ['javob', ' = ', 'yigindi(3, 4)'], [0,1,2], ['javob = 7', 'javob = 7', 'javob = 7'], ['Funksiya chaqiruvi qiymat qaytarishi mumkin.', 'A function call can produce a value.', 'Вызов функции может вернуть значение.']),
        FIX(['Qiymatni chiqarish emas, qaytarish uchun return qo‘shing.', 'Add return so the function returns instead of only printing.', 'Добавьте return, чтобы функция возвращала, а не только выводила значение.'], 'def kvadrat(x):\n    print(x * x)', 'def kvadrat(x):\n    return x * x', ['Qiymat qaytarildi', 'Value returned', 'Значение возвращено'], ['return natijani boshqa ifodada ishlatish imkonini beradi.', 'return lets other expressions use the result.', 'return позволяет использовать результат в других выражениях.']),
        FIX(['Funksiya tanasidagi return qatorini chekinishga joylashtiring.', 'Indent the return line inside the function.', 'Добавьте отступ для строки return внутри функции.'], 'def kub(x):\nreturn x ** 3', 'def kub(x):\n    return x ** 3', ['Kub hisoblandi', 'Cube calculated', 'Куб вычислен'], ['return funksiya tanasining bir qismi bo‘lishi kerak.', 'return must be inside the function body.', 'return должен находиться внутри тела функции.'])
      ]
    ),

    L(19, 5,
      ['Xatolarni boshqarish', 'Error handling', 'Обработка ошибок'],
      ['try, except va finally bloklari', 'The try, except and finally blocks', 'Блоки try, except и finally'],
      THEORY(
        ['Dastur xato keltirishi mumkin bo‘lgan kodni try ichida bajaradi. Xatolik yuz bersa, mos except bloki ishlaydi. finally esa har qanday holatda bajariladi.', 'Place risky code in try. If an exception occurs, a matching except block handles it. finally runs whether an error occurred or not.', 'Поместите потенциально ошибочный код в try. При исключении срабатывает подходящий except. finally выполняется независимо от ошибки.'],
        'try:\n    son = int("12")\nexcept ValueError:\n    print("Son kiriting")\nfinally:\n    print("Tekshirildi")',
        [['try xatolik bo‘lishi mumkin bo‘lgan kodni o‘rab turadi.', 'try wraps code that may raise an exception.', 'try оборачивает код, который может вызвать исключение.'], ['except ma’lum xatoni ushlaydi.', 'except handles a matching error.', 'except обрабатывает подходящую ошибку.'], ['finally yakuniy tozalash yoki xabar uchun qulay.', 'finally is useful for cleanup or a final message.', 'finally удобно использовать для очистки или заключительного сообщения.']],
        [['except turini aniq ko‘rsatish foydali.', 'It is useful to specify the exception type.', 'Полезно указывать тип исключения.'], ['try dan keyin except yoki finally bo‘lishi kerak.', 'A try block needs an except or finally block.', 'После try должен быть except или finally.']],
        ['try: xavfli_kod; except Xatolik: ishlov; finally: yakun.', 'try: risky_code; except ErrorType: handle; finally: cleanup.', 'try: рискованный_код; except ТипОшибки: обработка; finally: завершение.'],
        'try:\n    qiymat = int("abc")\nexcept ValueError:\n    qiymat = 0\nprint(qiymat)', ['0', '0', '0']),
      [
        MC(['try blokining vazifasi nima?', 'What is the purpose of a try block?', 'Какова задача блока try?'], '', [['Xatolik bo‘lishi mumkin bo‘lgan kodni bajarish', 'Run code that may raise an error', 'Выполнять код, который может вызвать ошибку'], ['Dastur nomini o‘zgartirish', 'Rename the program', 'Переименовать программу'], ['List yaratish', 'Create a list', 'Создать список']], 0, ['Xavfli kodni o‘rash', 'Wrap risky code', 'Обёртывать рискованный код'], ['try ichidagi xatolar except orqali ushlanishi mumkin.', 'Errors in try can be handled by except.', 'Ошибки в try можно обработать через except.']),
        MC(['int("salom") qaysi xatolikni keltiradi?', 'Which error does int("hello") raise?', 'Какую ошибку вызывает int("привет")?'], '', [['TypeError', 'ValueError', 'NameError'], ['TypeError', 'ValueError', 'NameError'], ['TypeError', 'ValueError', 'NameError']], 1, ['ValueError', 'ValueError', 'ValueError'], ['Matn butun songa aylantirilmagani uchun ValueError yuz beradi.', 'ValueError occurs because the text is not a valid integer.', 'ValueError возникает, потому что текст не является целым числом.']),
        MC(['finally qachon bajariladi?', 'When does finally run?', 'Когда выполняется finally?'], '', [['Faqat xatoda', 'Har qanday holatda', 'Faqat loop ichida'], ['Only on errors', 'In either case', 'Only inside loops'], ['Только при ошибке', 'В любом случае', 'Только внутри циклов']], 1, ['Har qanday holatda', 'In either case', 'В любом случае'], ['finally try bloki yakunlanganda bajariladi.', 'finally runs when the try statement finishes.', 'finally выполняется при завершении конструкции try.']),
        BUILD(['Xato bo‘lishi mumkin bo‘lgan kod uchun try blokini boshlang.', 'Start a try block for code that may fail.', 'Начните блок try для кода, который может завершиться ошибкой.'], ['try', ':'], [0,1], ['try boshlandi', 'try started', 'try начат'], ['try dan keyin ikki nuqta va chekinish keladi.', 'A colon and indented body follow try.', 'После try ставится двоеточие и тело с отступом.']),
        BUILD(['ValueError xatosini ushlaydigan qatorni yig‘ing.', 'Build a line that catches ValueError.', 'Соберите строку для перехвата ValueError.'], ['except ', 'ValueError', ':'], [0,1,2], ['ValueError ushlanadi', 'ValueError handled', 'ValueError обработана'], ['except dan keyin xatolik turi yozilishi mumkin.', 'The exception type can follow except.', 'После except можно указать тип исключения.']),
        BUILD(['Xatolik haqida xabarni chiqarish buyrug‘ini tuzing.', 'Build a print statement for an error message.', 'Соберите команду вывода сообщения об ошибке.'], ['print(', '"Qiymat noto‘g‘ri"', ')'], [0,1,2], ['Qiymat noto‘g‘ri', 'Invalid value', 'Неверное значение'], ['except tanasidagi kod ham chekinadi.', 'The except body is also indented.', 'Тело except также записывается с отступом.']),
        FIX(['except kalit so‘zini to‘g‘rilang.', 'Correct the except keyword.', 'Исправьте ключевое слово except.'], 'try:\n    son = int("x")\nexсept ValueError:\n    son = 0', 'try:\n    son = int("x")\nexcept ValueError:\n    son = 0', ['Xato boshqarildi', 'Error handled', 'Ошибка обработана'], ['except lotin harflarida yozilishi kerak.', 'except must use Latin characters.', 'except должен быть написан латинскими буквами.']),
        FIX(['except tanasiga chekinish qo‘shing.', 'Indent the except body.', 'Добавьте отступ в тело except.'], 'try:\n    son = int("x")\nexcept ValueError:\nson = 0', 'try:\n    son = int("x")\nexcept ValueError:\n    son = 0', ['0', '0', '0'], ['Except blokining tanasi ichkariga suriladi.', 'The except body must be indented.', 'Тело except должно иметь отступ.'])
      ]
    ),

    L(20, 5,
      ['List comprehension', 'List comprehensions', 'Генераторы списков'],
      ['Qisqa ifoda bilan yangi ro‘yxat yaratish', 'Create a list with a concise expression', 'Создание списка с помощью краткого выражения'],
      THEORY(
        ['List comprehension mavjud ketma-ketlikdan yangi list yaratadi. Ifoda, for qismi va ixtiyoriy if sharti bitta qatorga jamlanadi.', 'A list comprehension creates a new list from an iterable. It combines an expression, a for clause and an optional if condition.', 'Генератор списка создаёт новый список из итерируемого объекта. Он объединяет выражение, часть for и необязательное условие if.'],
        'sonlar = [1, 2, 3, 4]\nkvadratlar = [n * n for n in sonlar if n > 2]',
        [['n * n yangi elementni hisoblaydi.', 'n * n calculates each new item.', 'n * n вычисляет каждый новый элемент.'], ['for n in sonlar mavjud qiymatlarni aylantiradi.', 'for n in sonlar iterates over existing values.', 'for n in sonlar перебирает существующие значения.'], ['if n > 2 faqat shartga mos qiymatlarni tanlaydi.', 'if n > 2 keeps only matching values.', 'if n > 2 оставляет только подходящие значения.']],
        [['Ifoda qismi for dan oldin keladi.', 'The expression comes before for.', 'Выражение ставится перед for.'], ['Filtrlash sharti if bilan oxirida yoziladi.', 'Put the filter condition after for using if.', 'Условие фильтрации записывается после for с помощью if.']],
        ['[ifoda for element in ketma_ketlik if shart] — shart ixtiyoriy.', '[expression for item in iterable if condition] — condition is optional.', '[выражение for элемент in последовательность if условие] — условие необязательно.'],
        'juft = [x for x in range(6) if x % 2 == 0]\nprint(juft)', ['[0, 2, 4]', '[0, 2, 4]', '[0, 2, 4]']),
      [
        MC(['List comprehension qaysi natijani hosil qiladi?', 'What does this list comprehension produce?', 'Что создаёт это выражение?'], '[x * 2 for x in [1, 2, 3]]', [['[1, 2, 3]', '[2, 4, 6]', '[3, 6, 9]'], ['[1, 2, 3]', '[2, 4, 6]', '[3, 6, 9]'], ['[1, 2, 3]', '[2, 4, 6]', '[3, 6, 9]']], 1, ['[2, 4, 6]', '[2, 4, 6]', '[2, 4, 6]'], ['Har bir x ikki baravar qilinadi.', 'Each x is doubled.', 'Каждое x умножается на два.']),
        MC(['Comprehension ichida if qanday vazifa bajaradi?', 'What does if do in a comprehension?', 'Какую роль выполняет if в генераторе списка?'], '', [['Elementlarni filtrlash', 'Filter items', 'Фильтрует элементы'], ['Listni o‘chiradi', 'Deletes a list', 'Удаляет список'], ['Funksiya chaqiradi', 'Calls a function', 'Вызывает функцию']], 0, ['Filtrlash', 'Filtering', 'Фильтрация'], ['if faqat shart rost bo‘lgan qiymatlarni qo‘shadi.', 'if includes only values that meet the condition.', 'if добавляет только значения, удовлетворяющие условию.']),
        MC(['Qaysi qism yangi list elementini hisoblaydi?', 'Which part computes each new list item?', 'Какая часть вычисляет новый элемент списка?'], '[n + 1 for n in sonlar]', [['n + 1', 'for n', 'in sonlar'], ['n + 1', 'for n', 'in sonlar'], ['n + 1', 'for n', 'in sonlar']], 0, ['n + 1', 'n + 1', 'n + 1'], ['Ifoda qismi har bir element uchun qayta hisoblanadi.', 'The expression is evaluated for each item.', 'Выражение вычисляется для каждого элемента.']),
        BUILD(['Kvadratlar listining boshlanishini yig‘ing.', 'Build the start of a squares list comprehension.', 'Соберите начало генератора списка квадратов.'], ['kvadratlar', ' = ', '[', 'x * x', ' for x in sonlar', ']'], [0,1,2,3,4,5], ['Kvadratlar listi', 'Squares list', 'Список квадратов'], ['Ifoda qismi for qismidan oldin yoziladi.', 'The expression comes before the for clause.', 'Выражение ставится перед частью for.']),
        BUILD(['Faqat juft sonlarni tanlash shartini qo‘shing.', 'Add a condition that keeps even numbers only.', 'Добавьте условие, оставляющее только чётные числа.'], [' if ', 'x % 2 == 0'], [0,1], ['Juft qiymatlar tanlandi', 'Even values selected', 'Выбраны чётные значения'], ['Juftlikni tekshirish uchun qoldiq 0 bo‘ladi.', 'An even number has remainder 0 when divided by 2.', 'У чётного числа остаток при делении на 2 равен 0.']),
        BUILD(['0 dan 4 gacha qiymatlar uchun range qo‘shing.', 'Add a range that supplies values from 0 to 3.', 'Добавьте range со значениями от 0 до 3.'], ['for x in ', 'range(4)'], [0,1], ['0, 1, 2, 3', '0, 1, 2, 3', '0, 1, 2, 3'], ['range(4) 0 dan 3 gacha qiymatlar beradi.', 'range(4) supplies values 0 through 3.', 'range(4) выдаёт значения от 0 до 3.']),
        FIX(['List comprehension qavslarini kvadrat qavsga almashtiring.', 'Replace the parentheses with square brackets.', 'Замените круглые скобки квадратными.'], 'sonlar = (x * 2 for x in range(4))', 'sonlar = [x * 2 for x in range(4)]', ['List yaratildi', 'List created', 'Список создан'], ['List comprehension natijasi list bo‘lishi uchun [ ] ishlatiladi.', 'Use [ ] to create a list comprehension.', 'Используйте [ ], чтобы создать генератор списка.']),
        FIX(['for qismini ifodadan keyin joylashtiring.', 'Move the for clause after the expression.', 'Переместите часть for после выражения.'], 'yangi = [for x in sonlar x * 2]', 'yangi = [x * 2 for x in sonlar]', ['Yangi list', 'New list', 'Новый список'], ['Tartib: ifoda, keyin for element in ketma-ketlik.', 'Order: expression, then for item in iterable.', 'Порядок: выражение, затем for элемент in последовательность.'])
      ]
    ),

    L(21, 6,
      ['Modullar va import', 'Modules and imports', 'Модули и import'],
      ['Tayyor kutubxonalar va kodni qayta ishlatish', 'Use libraries and reuse code', 'Использование библиотек и повторное применение кода'],
      THEORY(
        ['Modul — Python kodi saqlangan fayl. import orqali uning funksiyalari va qiymatlarini ishlatish mumkin. from ... import esa kerakli nomni bevosita olib kiradi.', 'A module is a file containing Python code. import lets you use its functions and values. from ... import brings selected names directly into scope.', 'Модуль — файл с кодом Python. import позволяет использовать его функции и значения. from ... import импортирует выбранные имена напрямую.'],
        'import math\nprint(math.sqrt(81))\nfrom random import randint\nprint(randint(1, 6))',
        [['import math modulni ulaydi.', 'import math loads the module.', 'import math подключает модуль.'], ['math.sqrt() modul nomi orqali chaqiriladi.', 'Call math.sqrt() through the module name.', 'math.sqrt() вызывается через имя модуля.'], ['from random import randint nomni bevosita kiritadi.', 'from random import randint imports a name directly.', 'from random import randint импортирует имя напрямую.']],
        [['Modul nomini o‘zgaruvchi nomi bilan berkitib qo‘ymang.', 'Avoid shadowing a module name with a variable.', 'Не перекрывайте имя модуля именем переменной.'], ['import satri funksiyadan tashqarida ham yozilishi mumkin.', 'An import can be placed at module level.', 'Команду import можно размещать на уровне модуля.']],
        ['import modul; modul.funksiya(). Tanlab olish: from modul import nom.', 'import module; module.function(). Selective import: from module import name.', 'import модуль; модуль.функция(). Выборочный импорт: from модуль import имя.'],
        'import math\nprint(math.ceil(2.2))', ['3', '3', '3']),
      [
        MC(['math modulini ulash uchun qaysi qator kerak?', 'Which line imports the math module?', 'Какая строка импортирует модуль math?'], '', [['include math', 'import math', 'using math'], ['include math', 'import math', 'using math'], ['include math', 'import math', 'using math']], 1, ['import math', 'import math', 'import math'], ['Python moduli import kalit so‘zi bilan ulanadi.', 'Python modules are loaded with import.', 'Модули Python подключаются с помощью import.']),
        MC(['math.sqrt(25) natijasi nima?', 'What is the result of math.sqrt(25)?', 'Каков результат math.sqrt(25)?'], '', [['5', '25', '10'], ['5', '25', '10'], ['5', '25', '10']], 0, ['5.0', '5.0', '5.0'], ['sqrt() kvadrat ildizni hisoblaydi.', 'sqrt() calculates the square root.', 'sqrt() вычисляет квадратный корень.']),
        MC(['from random import randint nimani anglatadi?', 'What does from random import randint mean?', 'Что означает from random import randint?'], '', [['Butun random son funksiyasini bevosita import qilish', 'Import randint directly from random', 'Импортировать randint напрямую из random'], ['random modulini o‘chirish', 'Delete the random module', 'Удалить модуль random'], ['List yaratish', 'Create a list', 'Создать список']], 0, ['randint import qilindi', 'randint imported', 'randint импортирована'], ['Bu shakl tanlangan nomni bevosita ishlatishga imkon beradi.', 'This form lets you use the selected name directly.', 'Эта форма позволяет использовать выбранное имя напрямую.']),
        BUILD(['math modulini import qiling.', 'Import the math module.', 'Импортируйте модуль math.'], ['import ', 'math'], [0,1], ['math ulandi', 'math imported', 'math импортирован'], ['import dan keyin modul nomi yoziladi.', 'Write the module name after import.', 'После import указывается имя модуля.']),
        BUILD(['Modul orqali pi qiymatini chaqiring.', 'Access pi through the module.', 'Обратитесь к pi через модуль.'], ['math', '.', 'pi'], [0,1,2], ['3.14159…', '3.14159…', '3.14159…'], ['Moduldagi nom nuqta bilan ajratiladi.', 'Use a dot to access a module member.', 'Для обращения к атрибуту модуля используется точка.']),
        BUILD(['random modulidan choice nomini import qiling.', 'Import choice from the random module.', 'Импортируйте choice из модуля random.'], ['from ', 'random', ' import ', 'choice'], [0,1,2,3], ['choice tayyor', 'choice ready', 'choice готова'], ['from modul import nom shakli tanlangan nomni olib kiradi.', 'from module import name imports a selected name.', 'from модуль import имя импортирует выбранное имя.']),
        FIX(['import kalit so‘zini to‘g‘rilang.', 'Correct the import keyword.', 'Исправьте ключевое слово import.'], 'improt math', 'import math', ['Modul ulandi', 'Module imported', 'Модуль импортирован'], ['import so‘zidagi harflar tartibini to‘g‘rilang.', 'Correct the spelling of import.', 'Исправьте написание import.']),
        FIX(['Modul funksiya chaqiruviga nuqtani qo‘shing.', 'Add the dot for a module function call.', 'Добавьте точку в вызов функции модуля.'], 'math sqrt(16)', 'math.sqrt(16)', ['4.0', '4.0', '4.0'], ['Modul va uning a’zosi nuqta bilan ajratiladi.', 'Separate a module and its member with a dot.', 'Модуль и его атрибут разделяются точкой.'])
      ]
    ),

    L(22, 6,
      ['Fayllar bilan ishlash', 'Working with files', 'Работа с файлами'],
      ['Faylni ochish, o‘qish va xavfsiz yopish', 'Open, read and safely close files', 'Открытие, чтение и безопасное закрытие файлов'],
      THEORY(
        ['open() fayl obyektini ochadi. with konstruktsiyasi blok tugaganda faylni avtomatik yopadi. Rejimlar: r — o‘qish, w — yozish, a — oxiriga qo‘shish.', 'open() creates a file object. The with statement closes it automatically when the block ends. Modes: r reads, w writes, a appends.', 'open() открывает файловый объект. Конструкция with автоматически закрывает файл после блока. Режимы: r — чтение, w — запись, a — добавление.'],
        'with open("matn.txt", "r", encoding="utf-8") as fayl:\n    matn = fayl.read()\nprint(matn)',
        [['with resursni xavfsiz boshqaradi.', 'with manages the resource safely.', 'with безопасно управляет ресурсом.'], ['read() fayl matnini o‘qiydi.', 'read() reads file text.', 'read() читает текст файла.'], ['encoding UTF-8 belgilarini to‘g‘ri o‘qishga yordam beradi.', 'encoding helps read UTF-8 characters correctly.', 'encoding помогает корректно читать символы UTF-8.']],
        [['w rejimi mavjud fayl mazmunini almashtiradi.', 'Mode w replaces existing file contents.', 'Режим w заменяет содержимое существующего файла.'], ['Fayl yo‘li va rejimini tekshiring.', 'Check the file path and mode.', 'Проверяйте путь к файлу и режим.']],
        ['with open(yo‘l, rejim, encoding=...) as fayl:; blok ichida read() yoki write().', 'with open(path, mode, encoding=...) as file:; use read() or write() inside.', 'with open(путь, режим, encoding=...) as file:; внутри используйте read() или write().'],
        'with open("natija.txt", "w", encoding="utf-8") as fayl:\n    fayl.write("Salom")', ['Faylga Salom yoziladi', 'Writes Salom to the file', 'Записывает Salom в файл']),
      [
        MC(['Faylni o‘qish rejimi qaysi?', 'Which mode reads a file?', 'Какой режим открывает файл для чтения?'], '', [['w', 'r', 'a'], ['w', 'r', 'a'], ['w', 'r', 'a']], 1, ['r', 'r', 'r'], ['r rejimi mavjud faylni o‘qish uchun ochadi.', 'Mode r opens an existing file for reading.', 'Режим r открывает существующий файл для чтения.']),
        MC(['with konstruktsiyasining afzalligi nima?', 'What is an advantage of the with statement?', 'В чём преимущество конструкции with?'], '', [['Faylni avtomatik yopadi', 'Closes the file automatically', 'Автоматически закрывает файл'], ['Internetni yoqadi', 'Enables the internet', 'Включает интернет'], ['Listni saralaydi', 'Sorts a list', 'Сортирует список']], 0, ['Avtomatik yopadi', 'Closes automatically', 'Закрывает автоматически'], ['with blok tugaganda faylni yopadi.', 'with closes the file when the block ends.', 'with закрывает файл после завершения блока.']),
        MC(['Fayl oxiriga yangi ma’lumot qo‘shish rejimi qaysi?', 'Which mode appends data to a file?', 'Какой режим добавляет данные в конец файла?'], '', [['r', 'w', 'a'], ['r', 'w', 'a'], ['r', 'w', 'a']], 2, ['a', 'a', 'a'], ['a rejimi mavjud mazmun oxiriga yozadi.', 'Mode a writes at the end of existing content.', 'Режим a записывает данные в конец существующего содержимого.']),
        BUILD(['Faylni o‘qish uchun with va open boshlanishini yozing.', 'Build the start of a with-open read statement.', 'Соберите начало конструкции with open для чтения.'], ['with ', 'open(', '"matn.txt"', ', ', '"r"', ')', ' as fayl:'], [0,1,2,3,4,5,6], ['Fayl ochildi', 'File opened', 'Файл открыт'], ['open() yo‘l va rejimni qabul qiladi.', 'open() receives a path and a mode.', 'open() принимает путь и режим.']),
        BUILD(['Fayl ichidagi matnni o‘qing.', 'Read text from the file.', 'Прочитайте текст из файла.'], ['matn', ' = ', 'fayl', '.', 'read', '(', ')'], [0,1,2,3,4,5,6], ['Matn o‘qildi', 'Text read', 'Текст прочитан'], ['read() fayldagi ma’lumotni qaytaradi.', 'read() returns the file contents.', 'read() возвращает содержимое файла.']),
        BUILD(['Faylga matn yozish metodini yig‘ing.', 'Build a method call that writes text to a file.', 'Соберите вызов метода записи текста в файл.'], ['fayl', '.', 'write', '(', '"Salom"', ')'], [0,1,2,3,4,5], ['Salom yozildi', 'Salom written', 'Salom записано'], ['write() faylga satr yozadi.', 'write() writes a string to the file.', 'write() записывает строку в файл.']),
        FIX(['Fayl rejimini o‘qish uchun r ga almashtiring.', 'Change the file mode to r for reading.', 'Измените режим файла на r для чтения.'], 'fayl = open("matn.txt", "w")', 'fayl = open("matn.txt", "r")', ['O‘qish rejimi', 'Read mode', 'Режим чтения'], ['w yozadi, r o‘qiydi.', 'w writes; r reads.', 'w записывает, r читает.']),
        FIX(['with qatorining ikki nuqtasini qo‘shing.', 'Add the colon to the with statement.', 'Добавьте двоеточие в строку with.'], 'with open("matn.txt", "r") as fayl\n    matn = fayl.read()', 'with open("matn.txt", "r") as fayl:\n    matn = fayl.read()', ['Fayl bloki tayyor', 'File block ready', 'Блок файла готов'], ['with sarlavhasi ikki nuqta bilan tugaydi.', 'The with header ends with a colon.', 'Заголовок with заканчивается двоеточием.'])
      ]
    ),

    L(23, 6,
      ['OOP: klass va obyekt', 'OOP: classes and objects', 'ООП: классы и объекты'],
      ['Ma’lumot va xatti-harakatni birlashtirish', 'Combine data and behavior', 'Объединение данных и поведения'],
      THEORY(
        ['Klass obyekt yaratish uchun qolip. Obyekt klassdan yaratilgan nusxa. Atributlar holatni, metodlar esa obyekt bajaradigan amallarni ifodalaydi.', 'A class is a blueprint for creating objects. An object is an instance of a class. Attributes describe state; methods describe behavior.', 'Класс — шаблон для создания объектов. Объект — экземпляр класса. Атрибуты описывают состояние, методы — поведение.'],
        `class It:
    pass

olma = It()
print(type(olma).__name__)`,
        [['class yangi klass ta’riflaydi.', 'class defines a new class.', 'class определяет новый класс.'], ['It() klassdan obyekt yaratadi.', 'It() creates an object from the class.', 'It() создаёт объект класса.'], ['pass hozircha bo‘sh tana uchun ishlatiladi.', 'pass is used for an empty body for now.', 'pass используется для пока пустого тела.']],
        [['Klass nomlari odatda katta harf bilan boshlanadi.', 'Class names usually start with an uppercase letter.', 'Имена классов обычно начинаются с заглавной буквы.'], ['Klass tanasida chekinish bo‘lishi kerak.', 'The class body must be indented.', 'Тело класса должно иметь отступ.']],
        ['class KlassNomi:; keyin nusxa yaratish: obyekt = KlassNomi().', 'class ClassName:; create an instance with object = ClassName().', 'class ИмяКласса:; создайте экземпляр: объект = ИмяКласса().'],
        `class Mashina:
    tur = "elektr"

avto = Mashina()
print(avto.tur)`, ['elektr', 'electric', 'электро']),
      [
        MC(['Klass nima?', 'What is a class?', 'Что такое класс?'], '', [['Obyektlar uchun qolip', 'A blueprint for objects', 'Шаблон для объектов'], ['Faqat funksiya', 'Only a function', 'Только функция'], ['List metodi', 'A list method', 'Метод списка']], 0, ['Qolip', 'Blueprint', 'Шаблон'], ['Klass obyektlarning tuzilishi va xatti-harakatini belgilaydi.', 'A class defines the structure and behavior of objects.', 'Класс определяет структуру и поведение объектов.']),
        MC(['Mashina() ifodasi nimani bajaradi?', 'What does Mashina() do?', 'Что делает Mashina()?'], 'class Mashina:\n    pass', [['Klassni o‘chiradi', 'Creates an instance', 'Удаляет класс'], ['Obyekt yaratadi', 'Creates an object', 'Создаёт объект'], ['Fayl ochadi', 'Opens a file', 'Открывает файл']], 1, ['Obyekt yaratadi', 'Creates an object', 'Создаёт объект'], ['Klass nomini qavs bilan chaqirish obyekt yaratadi.', 'Calling a class with parentheses creates an instance.', 'Вызов класса со скобками создаёт экземпляр.']),
        MC(['Obyektning xususiyatlari qanday ataladi?', 'What are an object’s properties called?', 'Как называются свойства объекта?'], '', [['Atributlar', 'Sikllar', 'Indekslar'], ['Attributes', 'Loops', 'Indexes'], ['Атрибуты', 'Циклы', 'Индексы']], 0, ['Atributlar', 'Attributes', 'Атрибуты'], ['Atributlar obyektning ma’lumotlarini saqlaydi.', 'Attributes store an object’s data.', 'Атрибуты хранят данные объекта.']),
        BUILD(['Kitob nomli klassni boshlang.', 'Start a class named Kitob.', 'Начните класс с именем Kitob.'], ['class ', 'Kitob', ':'], [0,1,2], ['Klass aniqlandi', 'Class defined', 'Класс определён'], ['class dan keyin nom va ikki nuqta yoziladi.', 'Write the name and a colon after class.', 'После class укажите имя и двоеточие.']),
        BUILD(['Kitob klassidan obyekt yarating.', 'Create an object from the Kitob class.', 'Создайте объект класса Kitob.'], ['kitob', ' = ', 'Kitob', '(', ')'], [0,1,2,3,4], ['Obyekt yaratildi', 'Object created', 'Объект создан'], ['Klassni qavs bilan chaqirish nusxa yaratadi.', 'Calling a class with parentheses creates an instance.', 'Вызов класса со скобками создаёт экземпляр.']),
        BUILD(['Obyektning nom atributini o‘qing.', 'Read the object’s nom attribute.', 'Прочитайте атрибут nom объекта.'], ['kitob', '.', 'nom'], [0,1,2], ['Python asoslari', 'Python basics', 'Основы Python'], ['Atributga nuqta orqali murojaat qilinadi.', 'Access an attribute with a dot.', 'К атрибуту обращаются через точку.']),
        FIX(['Klass ta’rifidagi ikki nuqtani qo‘shing.', 'Add the colon to the class definition.', 'Добавьте двоеточие в определение класса.'], 'class Kitob\n    pass', 'class Kitob:\n    pass', ['Klass tayyor', 'Class ready', 'Класс готов'], ['Klass sarlavhasi ikki nuqta bilan tugaydi.', 'A class header ends with a colon.', 'Заголовок класса заканчивается двоеточием.']),
        FIX(['Obyekt yaratish uchun klass nomidan keyin qavs qo‘shing.', 'Add parentheses after the class name to create an object.', 'Добавьте скобки после имени класса, чтобы создать объект.'], 'kitob = Kitob', 'kitob = Kitob()', ['Nusxa yaratildi', 'Instance created', 'Экземпляр создан'], ['Kitob — klass nomi; Kitob() obyekt yaratadi.', 'Kitob is the class; Kitob() creates an object.', 'Kitob — имя класса; Kitob() создаёт объект.'])
      ]
    ),

    L(24, 6,
      ['__init__, metodlar va meros', '__init__, methods and inheritance', '__init__, методы и наследование'],
      ['Obyektni boshlash va klasslarni kengaytirish', 'Initialize objects and extend classes', 'Инициализация объектов и расширение классов'],
      THEORY(
        ['__init__ obyekt yaratilganda avtomatik chaqiriladigan boshlang‘ich metod. self joriy obyektni bildiradi. Meros yangi klassga boshqa klassning xususiyat va metodlarini olish imkonini beradi.', '__init__ is an initializer called when an object is created. self refers to the current instance. Inheritance lets a new class reuse another class’s attributes and methods.', '__init__ — метод инициализации, который вызывается при создании объекта. self обозначает текущий экземпляр. Наследование позволяет новому классу использовать свойства и методы другого класса.'],
        `class Hayvon:
    def __init__(self, nom):
        self.nom = nom

    def tanishtir(self):
        return self.nom

class Qush(Hayvon):
    pass`,
        [['self.nom atributni shu obyektga biriktiradi.', 'self.nom attaches the attribute to this object.', 'self.nom связывает атрибут с этим объектом.'], ['__init__ obyekt yaratilganda ishlaydi.', '__init__ runs when an object is created.', '__init__ выполняется при создании объекта.'], ['Qush(Hayvon) Hayvon klassidan meros oladi.', 'Qush(Hayvon) inherits from Hayvon.', 'Qush(Hayvon) наследуется от Hayvon.']],
        [['Metodlarda birinchi parametr odatda self bo‘ladi.', 'The first method parameter is usually self.', 'Первым параметром метода обычно является self.'], ['__init__ nomidagi ikki pastki chiziqni saqlang.', 'Keep both pairs of underscores in __init__.', 'Сохраняйте обе пары подчёркиваний в __init__.']],
        ['def __init__(self, ...): obyekt atributlarini boshlang‘ich qiymatlang. Meros: class Bola(Ota):.', 'def __init__(self, ...): initialize object attributes. Inheritance: class Child(Parent):.', 'def __init__(self, ...): задайте начальные атрибуты объекта. Наследование: class Потомок(Родитель):.'],
        `class Hisob:
    def __init__(self, qiymat):
        self.qiymat = qiymat

hisob = Hisob(10)
print(hisob.qiymat)`, ['10', '10', '10']),
      [
        MC(['__init__ qachon chaqiriladi?', 'When is __init__ called?', 'Когда вызывается __init__?'], '', [['Obyekt yaratilganda', 'When an object is created', 'При создании объекта'], ['Faqat dastur yopilganda', 'Only when a program closes', 'Только при закрытии программы'], ['Har bir print da', 'On every print', 'При каждом print']], 0, ['Obyekt yaratilganda', 'When an object is created', 'При создании объекта'], ['__init__ boshlang‘ich atributlarni sozlash uchun ishlatiladi.', '__init__ initializes an object’s attributes.', '__init__ используется для начальной настройки атрибутов объекта.']),
        MC(['Metod ichidagi self nimani bildiradi?', 'What does self refer to inside a method?', 'Что обозначает self внутри метода?'], '', [['Joriy obyektni', 'The current instance', 'Текущий объект'], ['Klass nomini', 'The class name', 'Имя класса'], ['Modulni', 'A module', 'Модуль']], 0, ['Joriy obyekt', 'Current instance', 'Текущий объект'], ['self metod ishlayotgan obyektga murojaat qiladi.', 'self refers to the instance using the method.', 'self ссылается на объект, который использует метод.']),
        MC(['class Qush(Hayvon): nimani bildiradi?', 'What does class Qush(Hayvon): mean?', 'Что означает class Qush(Hayvon):?'], '', [['Qush Hayvon dan meros oladi', 'Qush inherits from Hayvon', 'Qush наследуется от Hayvon'], ['Hayvon Qush dan meros oladi', 'Hayvon inherits from Qush', 'Hayvon наследуется от Qush'], ['Ikkala klass o‘chadi', 'Both classes are deleted', 'Оба класса удаляются']], 0, ['Meros olish', 'Inheritance', 'Наследование'], ['Qavs ichidagi klass ota klass hisoblanadi.', 'The class in parentheses is the parent class.', 'Класс в скобках является родительским.']),
        BUILD(['Boshlang‘ich metod sarlavhasini yig‘ing.', 'Build the initializer method header.', 'Соберите заголовок метода инициализации.'], ['def ', '__init__', '(', 'self', ')', ':'], [0,1,2,3,4,5], ['Initializer tayyor', 'Initializer ready', 'Инициализатор готов'], ['__init__ maxsus nomi va self parametrini saqlaydi.', 'Keep the special __init__ name and self parameter.', 'Сохраните специальное имя __init__ и параметр self.']),
        BUILD(['Obyektning nom atributiga qiymat bering.', 'Assign a value to the object’s nom attribute.', 'Присвойте значение атрибуту nom объекта.'], ['self', '.', 'nom', ' = ', 'nom'], [0,1,2,3,4], ['Atribut saqlandi', 'Attribute stored', 'Атрибут сохранён'], ['self.nom atributni aynan joriy obyektga yozadi.', 'self.nom stores the attribute on the current instance.', 'self.nom сохраняет атрибут в текущем экземпляре.']),
        BUILD(['Ota klassdan meros oluvchi klassni yozing.', 'Build a class that inherits from a parent class.', 'Соберите класс, наследующий родительский класс.'], ['class ', 'Qush', '(', 'Hayvon', ')', ':'], [0,1,2,3,4,5], ['Meros belgilandi', 'Inheritance set', 'Наследование задано'], ['Ota klass nomi qavs ichida ko‘rsatiladi.', 'Put the parent class name in parentheses.', 'Имя родительского класса указывается в скобках.']),
        FIX(['__init__ nomidagi yozuvni to‘g‘rilang.', 'Correct the initializer method name.', 'Исправьте имя метода инициализации.'], 'def _init_(self):\n    pass', 'def __init__(self):\n    pass', ['Initializer to‘g‘ri', 'Initializer is correct', 'Инициализатор верен'], ['Maxsus metod nomida ikkala tomonda ikkitadan pastki chiziq bor.', 'The special method name has two underscores on each side.', 'В специальном имени метода по два подчёркивания с каждой стороны.']),
        FIX(['self parametrini metodga qo‘shing.', 'Add self as the method parameter.', 'Добавьте self в параметры метода.'], 'def tanishtir():\n    return self.nom', 'def tanishtir(self):\n    return self.nom', ['Metod ishlaydi', 'Method works', 'Метод работает'], ['Oddiy instance metod birinchi parametr sifatida self oladi.', 'A regular instance method takes self as its first parameter.', 'Обычный метод экземпляра принимает self первым параметром.'])
      ]
    )
  ];

  window.SWALLOW_UNITS = [
    { id: 1, title: T('Python bilan tanishuv', 'Python foundations', 'Основы Python'), lessons: [1, 2, 3, 4] },
    { id: 2, title: T('Mantiq va shartlar', 'Logic and conditions', 'Логика и условия'), lessons: [5, 6, 7, 8] },
    { id: 3, title: T('Sikllar', 'Loops', 'Циклы'), lessons: [9, 10, 11, 12] },
    { id: 4, title: T('Ma’lumotlar to‘plami', 'Collections', 'Коллекции'), lessons: [13, 14, 15, 16] },
    { id: 5, title: T('Funksiyalar va xatolar', 'Functions and errors', 'Функции и ошибки'), lessons: [17, 18, 19, 20] },
    { id: 6, title: T('Python vositalari va OOP', 'Python tools and OOP', 'Инструменты Python и ООП'), lessons: [21, 22, 23, 24] }
  ];
})();
