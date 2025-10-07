// JavaScript для панели управления

document.addEventListener('DOMContentLoaded', function() {
    // Проверка авторизации
    const user = JSON.parse(localStorage.getItem('azamat_tender_user') || '{}');
    
    if (!user.isLoggedIn) {
        // Если пользователь не авторизован, перенаправляем на страницу входа
        window.location.href = 'login.html';
        return;
    }
    
    // Отображение информации о пользователе
    const userNameElement = document.querySelector('.user-name');
    const userRoleElement = document.querySelector('.user-role');
    
    if (userNameElement && user.name) {
        userNameElement.textContent = user.name;
    }
    
    if (userRoleElement && user.role) {
        let roleText = '';
        
        switch (user.role) {
            case 'customer':
                roleText = 'Заказчик';
                break;
            case 'supplier':
                roleText = 'Поставщик';
                break;
            case 'bank':
                roleText = 'Банк';
                break;
            default:
                roleText = 'Пользователь';
        }
        
        userRoleElement.textContent = roleText;
    }
    
    // Обработка выхода из системы
    const logoutButton = document.querySelector('.logout');
    
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Удаляем информацию о пользователе
            localStorage.removeItem('azamat_tender_user');
            
            // Перенаправляем на главную страницу
            window.location.href = 'index.html';
        });
    }
    
    // Обработка кнопок действий в таблицах
    const actionButtons = document.querySelectorAll('.btn-icon');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('title');
            const row = this.closest('tr');
            const id = row.querySelector('td:first-child').textContent;
            
            // В демо-режиме просто показываем уведомление о действии
            alert(`Действие "${action}" для элемента ${id}`);
        });
    });
    
    // Обработка кнопки "Создать закупку"
    const createTenderButton = document.querySelector('.section-header .btn-primary');
    
    if (createTenderButton) {
        createTenderButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // В демо-режиме просто показываем уведомление
            alert('Переход к созданию новой закупки');
        });
    }
    
    // Обработка кнопки "Все заявки"
    const allBidsButton = document.querySelector('.section-header .btn-secondary');
    
    if (allBidsButton) {
        allBidsButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // В демо-режиме просто показываем уведомление
            alert('Переход к странице всех заявок');
        });
    }
    
    // Добавление неоновых эффектов при наведении
    const addNeonEffect = (elements) => {
        elements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.classList.add('neon-glow');
            });
            
            element.addEventListener('mouseleave', function() {
                this.classList.remove('neon-glow');
            });
        });
    };
    
    // Применяем эффект к заголовкам и кнопкам
    addNeonEffect(document.querySelectorAll('.dashboard-header h1, .section-header h2'));
});
