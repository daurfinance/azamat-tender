// JavaScript для страниц авторизации

document.addEventListener('DOMContentLoaded', function() {
    // Обработка формы входа
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // В демо-версии просто проверяем, что поля не пустые
            if (email && password) {
                // Имитация успешного входа
                localStorage.setItem('azamat_tender_user', JSON.stringify({
                    email: email,
                    role: 'user',
                    name: email.split('@')[0],
                    isLoggedIn: true
                }));
                
                // Перенаправление на дашборд
                window.location.href = 'dashboard.html';
            } else {
                alert('Пожалуйста, заполните все поля');
            }
        });
    }
    
    // Обработка кнопок демо-доступа
    const demoButtons = document.querySelectorAll('.btn-demo');
    if (demoButtons.length > 0) {
        demoButtons.forEach(button => {
            button.addEventListener('click', function() {
                const role = this.getAttribute('data-role');
                
                // Создаем демо-пользователя в зависимости от роли
                let demoUser = {
                    isLoggedIn: true,
                    isDemoUser: true,
                    role: role
                };
                
                if (role === 'customer') {
                    demoUser.name = 'Демо Заказчик';
                    demoUser.email = 'demo.customer@azamat-tender.kz';
                    demoUser.company = 'ТОО "Демо Компания"';
                } else if (role === 'supplier') {
                    demoUser.name = 'Демо Поставщик';
                    demoUser.email = 'demo.supplier@azamat-tender.kz';
                    demoUser.company = 'ТОО "Демо Поставщик"';
                } else if (role === 'bank') {
                    demoUser.name = 'Демо Банк';
                    demoUser.email = 'demo.bank@azamat-tender.kz';
                    demoUser.company = 'АО "Демо Банк"';
                }
                
                // Сохраняем демо-пользователя
                localStorage.setItem('azamat_tender_user', JSON.stringify(demoUser));
                
                // Перенаправляем на соответствующую страницу
                if (role === 'customer') {
                    window.location.href = 'customer-dashboard.html';
                } else if (role === 'supplier') {
                    window.location.href = 'supplier-dashboard.html';
                } else if (role === 'bank') {
                    window.location.href = 'bank-dashboard.html';
                }
            });
        });
    }
    
    // Обработка формы регистрации
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        // Переключение ролей
        const roleOptions = document.querySelectorAll('.role-option');
        roleOptions.forEach(option => {
            option.addEventListener('click', function() {
                roleOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                const role = this.getAttribute('data-role');
                document.getElementById('role').value = role;
                
                // Показываем/скрываем дополнительные поля в зависимости от роли
                const companyFields = document.getElementById('company-fields');
                const bankFields = document.getElementById('bank-fields');
                
                if (role === 'customer' || role === 'supplier') {
                    companyFields.style.display = 'block';
                    bankFields.style.display = 'none';
                } else if (role === 'bank') {
                    companyFields.style.display = 'none';
                    bankFields.style.display = 'block';
                }
            });
        });
        
        // Обработка отправки формы
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const role = document.getElementById('role').value;
            const name = document.getElementById('name').value;
            
            // Проверка пароля
            if (password !== confirmPassword) {
                alert('Пароли не совпадают');
                return;
            }
            
            // В демо-версии просто проверяем, что обязательные поля заполнены
            if (email && password && name && role) {
                // Имитация успешной регистрации
                const successMessage = document.querySelector('.form-success');
                successMessage.style.display = 'block';
                successMessage.textContent = 'Регистрация успешно завершена! Перенаправление...';
                
                // Создаем пользователя
                const user = {
                    email: email,
                    name: name,
                    role: role,
                    isLoggedIn: true
                };
                
                // Добавляем дополнительные поля в зависимости от роли
                if (role === 'customer' || role === 'supplier') {
                    user.company = document.getElementById('company-name').value;
                    user.bin = document.getElementById('bin').value;
                } else if (role === 'bank') {
                    user.bankName = document.getElementById('bank-name').value;
                    user.bankLicense = document.getElementById('bank-license').value;
                }
                
                // Сохраняем пользователя
                localStorage.setItem('azamat_tender_user', JSON.stringify(user));
                
                // Перенаправляем через 2 секунды
                setTimeout(() => {
                    if (role === 'customer') {
                        window.location.href = 'customer-dashboard.html';
                    } else if (role === 'supplier') {
                        window.location.href = 'supplier-dashboard.html';
                    } else if (role === 'bank') {
                        window.location.href = 'bank-dashboard.html';
                    }
                }, 2000);
            } else {
                alert('Пожалуйста, заполните все обязательные поля');
            }
        });
    }
});
