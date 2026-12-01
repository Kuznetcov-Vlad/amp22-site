// ============================================================
// site.js — обработка формы заявки (лаба 5)
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // 1. Поиск формы через document.forms (по id="orderForm")
  const form = document.forms['orderForm'];

  // Если на странице нет формы — выходим (чтобы скрипт можно было
  // подключать на всех страницах без ошибок)
  if (!form) return;

  // 2. Обработчик на submit
  form.addEventListener('submit', function (event) {

    // 3. Отменяем перезагрузку страницы
    event.preventDefault();

    // 4. Получаем данные через FormData
    const formData = new FormData(form);

    // 5. Выводим данные в консоль разработчика
    console.log('=== Данные формы ===');
    for (const [key, value] of formData.entries()) {
      console.log(key + ': ' + value);
    }

    // 6. Валидация
    const name = formData.get('name').trim();
    const phone = formData.get('phone').replace(/\D/g, '');
    const area = formData.get('area');
    const agree = formData.get('agree'); // если чекбокс не отмечен — null

    let errors = [];

    if (!name) {
      errors.push('Не указано имя.');
    }
    if (phone.length !== 11) {
      errors.push('Телефон должен содержать 11 цифр.');
    }
    if (area !== null && area !== '' && Number(area) <= 0) {
      errors.push('Площадь должна быть положительным числом.');
    }
    if (!agree) {
      errors.push('Нужно согласие на обработку персональных данных.');
    }

    // 7. Показываем сообщение через SweetAlert
    if (errors.length > 0) {
      // Ошибка
      Swal.fire({
        icon: 'error',
        title: 'Проверьте форму',
        html: errors.map(e => '• ' + e).join('<br>'),
        confirmButtonText: 'Понятно'
      });
    } else {
      // Успех
      Swal.fire({
        icon: 'success',
        title: 'Заявка оформлена!',
        text: 'Мы свяжемся с вами в течение 15 минут.',
        confirmButtonText: 'Отлично'
      });
      form.reset();
    }
  });
});
