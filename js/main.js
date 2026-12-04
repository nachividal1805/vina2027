document.addEventListener('DOMContentLoaded', () => {
  // 1. OBSERVADOR DE TRANSICIONES IMPACTANTES AL HACER SCROLL
  const animatedElements = document.querySelectorAll(
    '.reveal, .reveal-zoom, .reveal-slide-left, .reveal-slide-right'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active-anim');
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedElements.forEach((el) => observer.observe(el));

  // 2. COMPARADOR INTERACTIVO ANTES Y DESPUÉS (1960 vs ACTUALIDAD)
  const rangeInput = document.getElementById('compareRange');
  const beforeImg = document.getElementById('beforeImg');
  const sliderLine = document.getElementById('sliderLine');
  const sliderHandle = document.getElementById('sliderHandle');

  if (rangeInput && beforeImg) {
    rangeInput.addEventListener('input', (e) => {
      const val = e.target.value;
      beforeImg.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      sliderLine.style.left = `${val}%`;
      sliderHandle.style.left = `${val}%`;
    });
  }

  // 3. VIDEOJUEGO DE TARJETAS INTERACTIVAS (BASADO EN LOS 6 TEXTOS)
  const gameBoard = document.getElementById('cardsGrid');
  if (gameBoard) {
    const questions = [
      {
        category: 'Historia y Origen',
        q: '¿En qué año se celebró la primera edición del Festival de Viña del Mar?',
        options: ['1960', '1967', '1969'],
        answer: 0
      },
      {
        category: 'Escenario Quinta Vergara',
        q: '¿Cómo se llamaba el techo inaugurado en 1967 con forma de gaviota en vuelo?',
        options: ['Arco del Pacífico', 'Concha Acústica', 'Palacio Vergara'],
        answer: 1
      },
      {
        category: 'Animadores',
        q: '¿Cuántos años seguidos condujo Antonio Vodanovic el Festival de Viña?',
        options: ['15 años', '22 años', '29 años'],
        answer: 2
      },
      {
        category: 'Animación 2027',
        q: '¿Quiénes conforman la dupla de animadores de Viña 2027?',
        options: ['Karen Doggenweiler y Rafael Araneda', 'María Luisa Godoy y Martín Cárcamo', 'Tonka Tomicic y Sergio Lagos'],
        answer: 0
      },
      {
        category: 'Premios Gaviotas',
        q: '¿Qué premio se entregaba entre 1960 y 1968 antes de crear la Gaviota de Plata?',
        options: ['Antorcha de Oro', 'Lira de Oro', 'Copihue de Plata'],
        answer: 1
      },
      {
        category: 'Gaviota de Platino',
        q: '¿Cuál de estos artistas ha recibido la exclusiva Gaviota de Platino?',
        options: ['Los Jaivas', 'Soda Stereo', 'Daddy Yankee'],
        answer: 0
      },
      {
        category: 'Fechas Confirmadas 2027',
        q: '¿Entre qué fechas se realizará la edición 66 de Viña 2027?',
        options: ['19 al 24 de febrero', '22 al 27 de febrero', '21 al 26 de febrero'],
        answer: 1
      },
      {
        category: 'Parrilla 2027',
        q: '¿Qué artistas abrirán el lunes 22 de febrero en Viña 2027?',
        options: ['Reik y Farruko', 'Pablo Alborán y JIHYO', 'Laura Pausini y Silvestre Dangond'],
        answer: 2
      }
    ];

    let score = 0;
    let answeredCount = 0;
    const scoreDisplay = document.getElementById('scoreVal');
    const progressDisplay = document.getElementById('progressVal');
    const resetBtn = document.getElementById('resetGameBtn');

    function renderCards() {
      gameBoard.innerHTML = '';
      score = 0;
      answeredCount = 0;
      updateHUD();

      questions.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'flip-card reveal';
        card.innerHTML = `
          <div class="flip-card-inner">
            <div class="flip-card-front">
              <span class="badge">${item.category}</span>
              <div class="card-number">#${idx + 1}</div>
              <p style="color: var(--text-muted); font-size: 0.9rem;">Haz clic para girar la tarjeta y responder</p>
            </div>
            <div class="flip-card-back">
              <div>
                <small style="color: var(--accent); font-weight:700;">${item.category}</small>
                <h4 style="margin-top: 0.5rem; font-size: 1rem;">${item.q}</h4>
              </div>
              <div class="quiz-options">
                ${item.options
                  .map(
                    (opt, oIdx) =>
                      `<button class="quiz-btn" data-index="${oIdx}">${opt}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;

        // Girar al hacer clic en el frente
        card.querySelector('.flip-card-front').addEventListener('click', () => {
          card.classList.add('flipped');
        });

        // Evaluar respuesta
        const buttons = card.querySelectorAll('.quiz-btn');
        buttons.forEach((btn) => {
          btn.addEventListener('click', () => {
            const chosen = parseInt(btn.dataset.index, 10);
            buttons.forEach((b) => (b.disabled = true));

            if (chosen === item.answer) {
              btn.classList.add('correct');
              score += 100;
            } else {
              btn.classList.add('wrong');
              buttons[item.answer].classList.add('correct');
            }

            answeredCount++;
            updateHUD();
          });
        });

        gameBoard.appendChild(card);
        observer.observe(card);
      });
    }

    function updateHUD() {
      if (scoreDisplay) scoreDisplay.textContent = `${score} pts`;
      if (progressDisplay) {
        let rank = 'Público de Galería';
        if (score >= 700) rank = '🏆 ¡Gaviota de Platino!';
        else if (score >= 500) rank = '🥇 ¡Gaviota de Oro!';
        else if (score >= 300) rank = '🥈 ¡Gaviota de Plata!';
        progressDisplay.textContent = `${answeredCount}/${questions.length} tarjetas | Premio: ${rank}`;
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', renderCards);
    }

    renderCards();
  }
});
