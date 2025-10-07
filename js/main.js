// Основной JavaScript файл для Azamat Tender

document.addEventListener('DOMContentLoaded', function() {
    // Анимация для хедера при скролле
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Обработчики для демо-режима
    const demoButtons = document.querySelectorAll('.demo-card .btn');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const role = this.parentElement.querySelector('h3').textContent;
            
            if (role.includes('заказчика')) {
                window.location.href = 'demo-customer.html';
            } else if (role.includes('поставщика')) {
                window.location.href = 'demo-supplier.html';
            } else if (role.includes('банка')) {
                window.location.href = 'demo-bank.html';
            }
        });
    });

    // Обработчики для кнопок авторизации
    const loginButton = document.querySelector('.btn-login');
    const registerButton = document.querySelector('.btn-register');
    
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
    
    if (registerButton) {
        registerButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'register.html';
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
    addNeonEffect(document.querySelectorAll('.section-title, .feature-card h3, .step-number'));
});
