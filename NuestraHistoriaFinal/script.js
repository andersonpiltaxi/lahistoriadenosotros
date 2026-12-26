
const pages = [...document.querySelectorAll('.page')];
let current = 0;
const $ = id => document.getElementById(id);
let timer;

// CAMBIO DE PAGINAS

function show(i) {
    clearTimeout(timer);
    current = Math.max(0, Math.min(i, pages.length - 1));

    pages.forEach((p, n) =>
        p.classList.toggle('active', n === current)
    );

    $('prev').disabled = current === 0;
    $('next').disabled = current === pages.length - 1;
    $('progress').textContent = `${current + 1} / ${pages.length}`;

    window.scrollTo(0, 0);
}

$('prev').onclick = () => show(current - 1);
$('next').onclick = () => show(current + 1);

$('restart').onclick = () => {
    $('cover').classList.remove('open');
    show(0);
};

// CORAZONES ANIMADOS

function hearts(el) {
    const r = el.getBoundingClientRect();

    for (let i = 0; i < 12; i++) {
        const h = document.createElement('span');

        h.className = 'float';
        h.textContent = '♥';
        h.style.left = r.left + r.width / 2 + 'px';
        h.style.top = r.top + r.height / 2 + 'px';
        h.style.setProperty('--x', (Math.random() * 220 - 110) + 'px');
        h.style.fontSize = (12 + Math.random() * 18) + 'px';

        document.body.append(h);

        setTimeout(() => h.remove(), 1600);
    }
}

// ABRIR PORTADA

function start() {
    if ($('cover').classList.contains('open')) return;

    $('cover').classList.add('open');
    hearts($('cover'));

    timer = setTimeout(() => {
        $('cover').classList.remove('open');
        show(1);
    }, 1500);
}

$('cover').onclick = $('start').onclick = start;

// CARTA DE CUATRO MESES

function toggle() {
    const open = $('surprise').classList.toggle('open');

    $('surprise').setAttribute('aria-expanded', open);

    $('letterToggle').textContent = open
        ? 'Cerrar carta ♡'
        : 'Abrir carta ♡';

    if (open) hearts($('surprise'));
}

$('surprise').onclick = $('letterToggle').onclick = toggle;

// CALENDARIO

const days = $('days');

function cell(t, cls) {
    const s = document.createElement('span');

    s.textContent = t;

    if (cls) s.className = cls;

    days.append(s);
}

['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(d => cell(d));

for (let i = 0; i < 5; i++) cell('');

for (let i = 1; i <= 31; i++) {
    cell(i === 26 ? '♥ 26' : i, i === 26 ? 'special' : '');
}

// CONTADOR DEL TIEMPO JUNTOS

function count() {
    const seconds = Math.max(
        0,
        Math.floor(
            (Date.now() - new Date('2026-08-26T00:00:00-05:00')) / 1000
        )
    );

    $('counter').textContent =
        `${Math.floor(seconds / 86400)} días · ` +
        `${Math.floor(seconds / 3600) % 24} horas · ` +
        `${Math.floor(seconds / 60) % 60} minutos`;
}

count();
setInterval(count, 1000);

// AGREGAR FOTOGRAFIAS

document.querySelectorAll('input[type=file]').forEach(input => {
    input.onchange = () => {
        if (!input.files[0]) return;

        const img = input.closest('.page').querySelector('img');

        if (img.dataset.temp) {
            URL.revokeObjectURL(img.dataset.temp);
        }

        img.dataset.temp = URL.createObjectURL(input.files[0]);
        img.src = img.dataset.temp;
        img.hidden = false;
    };
});

// MUSICA DE FONDO

const musica = document.getElementById('musica');

if (musica) {
    musica.volume = 0.4;
    musica.loop = true;

    document.addEventListener('click', function iniciarMusica() {
        musica.play().then(() => {
            document.removeEventListener('click', iniciarMusica);
        }).catch(console.error);
    });
}

// INICIAR PAGINA

show(0);
