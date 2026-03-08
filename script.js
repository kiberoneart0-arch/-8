document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы
    const surpriseBtn = document.getElementById('surpriseBtn');
    const flowersBtn = document.getElementById('flowersBtn');
    const surpriseDiv = document.getElementById('surprise');
    const smileBtn = document.getElementById('smileBtn');
    const smileCountSpan = document.getElementById('smileCount');
    const gif = document.getElementById('gif');
    const mainMessage = document.getElementById('mainMessage');
    const card = document.getElementById('greetingCard');
    
    let smileCount = 0;
    
    // Массив с дополнительными цветочными сообщениями
    const flowerMessages = [
        "🌷 Тюльпаны для самой красивой мамы!",
        "🌸 Весна пришла вместе с твоей улыбкой!",
        "🌼 Пусть каждый день цветет как сад!",
        "🌺 Ты прекрасна как миллион роз!",
        "💐 С 8 Марта, моя любимая мамочка!",
        "🌿 Пусть счастье расцветает в твоем сердце!"
    ];
    
    // Массив с поздравлениями (для смены текста)
    const congratulations = [
        "От всего сердца поздравляю тебя с Международным женским днём! Ты самая лучшая, самая добрая и самая красивая мама на свете. Спасибо тебе за тепло, заботу и любовь, которой ты меня окружаешь каждый день.",
        "Мамочка, ты мой главный человек! Желаю тебе весеннего настроения, море цветов и океан улыбок. Ты заслуживаешь самого лучшего! ❤️",
        "Спасибо, что ты есть! Твои руки самые теплые, твои объятия самые нежные, твое сердце самое доброе. Будь счастлива каждый день! 🌷",
        "Мама, с праздником! Ты — мое вдохновение, моя поддержка и моя радость. Пусть эта весна подарит тебе много приятных сюрпризов! 💐"
    ];
    
    // 1. Сюрприз по кнопке
    surpriseBtn.addEventListener('click', function() {
        surpriseDiv.classList.toggle('hidden');
        
        // Если показываем сюрприз, проигрываем анимацию
        if (!surpriseDiv.classList.contains('hidden')) {
            // Добавляем случайное цветочное сообщение
            const randomIndex = Math.floor(Math.random() * flowerMessages.length);
            surpriseDiv.querySelector('p').textContent = flowerMessages[randomIndex];
            
            // Встряхиваем карточку
            card.style.animation = 'shake 0.3s';
            setTimeout(() => {
                card.style.animation = '';
            }, 300);
            
            // Меняем текст поздравления (иногда)
            if (Math.random() > 0.5) {
                const msgIndex = Math.floor(Math.random() * congratulations.length);
                mainMessage.textContent = congratulations[msgIndex];
            }
        }
    });
    
    // 2. Добавить цветов
    flowersBtn.addEventListener('click', function() {
        // Создаем новый цветок
        const newFlower = document.createElement('div');
        newFlower.className = 'flower';
        newFlower.style.position = 'fixed';
        newFlower.style.left = Math.random() * 100 + '%';
        newFlower.style.top = Math.random() * 100 + '%';
        newFlower.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
        newFlower.style.opacity = '0.8';
        newFlower.style.zIndex = '100';
        newFlower.style.pointerEvents = 'none';
        
        // Выбираем случайный цветок
        const flowers = ['🌷', '🌼', '🌸', '🌺', '🌻', '🌹', '💐', '🌿'];
        newFlower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        
        document.body.appendChild(newFlower);
        
        // Удаляем цветок через 3 секунды
        setTimeout(() => {
            newFlower.remove();
        }, 3000);
        
        // Добавляем эффект для фона
        document.body.style.background = 'linear-gradient(135deg, #ffe4ec 0%, #ffc0cb 100%)';
        setTimeout(() => {
            document.body.style.background = 'linear-gradient(135deg, #f8e3e8 0%, #ffd5e5 100%)';
        }, 1000);
    });
    
    // 3. Счетчик улыбок
    smileBtn.addEventListener('click', function() {
        smileCount++;
        smileCountSpan.textContent = smileCount;
        
        // Создаем плавающую улыбку
        const floatingSmile = document.createElement('span');
        floatingSmile.textContent = '😊';
        floatingSmile.style.position = 'fixed';
        floatingSmile.style.left = event.clientX + 'px';
        floatingSmile.style.top = event.clientY + 'px';
        floatingSmile.style.fontSize = '2rem';
        floatingSmile.style.pointerEvents = 'none';
        floatingSmile.style.zIndex = '1000';
        floatingSmile.style.animation = 'floatUp 1.5s forwards';
        document.body.appendChild(floatingSmile);
        
        setTimeout(() => {
            floatingSmile.remove();
        }, 1500);
        
        // Каждые 5 улыбок меняем гифку (имитация)
        if (smileCount % 5 === 0) {
            gif.style.transform = 'scale(1.1) rotate(2deg)';
            setTimeout(() => {
                gif.style.transform = '';
            }, 500);
        }
    });
    
    // 4. Интерактив с гифкой
    gif.addEventListener('click', function() {
        this.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
        
        // Показываем сообщение
        alert('🌸 Ты самая лучшая мама на свете! 🌸');
    });
    
    // 5. Смена сообщения по двойному клику
    mainMessage.addEventListener('dblclick', function() {
        const randomIndex = Math.floor(Math.random() * congratulations.length);
        this.textContent = congratulations[randomIndex];
        this.style.backgroundColor = '#ffeef2';
        setTimeout(() => {
            this.style.backgroundColor = '';
        }, 500);
    });
    
    // 6. Добавляем анимацию для фоновых цветов при движении мыши
    document.addEventListener('mousemove', function(e) {
        const flowers = document.querySelectorAll('.flower');
        flowers.forEach((flower, index) => {
            if (index < 4) { // Только основные цветы
                const speed = 0.02;
                const x = (window.innerWidth - e.pageX * speed) / 10;
                const y = (window.innerHeight - e.pageY * speed) / 10;
                flower.style.transform = `translate(${x}px, ${y}px)`;
            }
        });
    });
    
    // Добавляем CSS анимацию для плавающих улыбок
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            50% { transform: translateX(10px); }
            75% { transform: translateX(-5px); }
        }
    `;
    document.head.appendChild(style);
    
    // Приветственное сообщение
    console.log('💐 Сайт для мамы от Марка готов! 💐');
});