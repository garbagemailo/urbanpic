document.addEventListener('DOMContentLoaded', function() {
  document.addEventListener('formValid', function(event) {
    const formData = event.detail || {};
    console.clear();
    console.log('=== Форма отправлена ===');
    console.log('ФИО:', formData.fullname || '(пусто)');
    console.log('Email:', formData.email || '(пусто)');
    console.log('Тема:', formData.subject || '(пусто)');
    console.log('Сообщение:', formData.message || '(пусто)');
    const ts = new Date().toLocaleString();
    console.log('Время отправки:', ts);
    console.log('=========================');
  });
});
