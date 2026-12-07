const habilidades = [
    {
        nombre: "JavaScript",
        logo: "img/js.png",
        altLogo: "Logo de JavaScript",
        escudo: "img/carta.png"
    },
    {
        nombre: "Java",
        logo: "img/java.png",
        altLogo: "Logo de Java",
        escudo: "img/carta.png"
    },
    {
        nombre: "CSS",
        logo: "img/css.png",
        altLogo: "Logo de CSS",
        escudo: "img/carta.png"
    },
    {
        nombre: "Bootstrap",
        logo: "img/bootstrap.png",
        altLogo: "Logo de Bootstrap",
        escudo: "img/carta.png"
    },
    {
        nombre: "SQL",
        logo: "img/sql.png",
        altLogo: "Logo de SQL",
        escudo: "img/carta.png"
    },
    {
        nombre: "HTML",
        logo: "img/html.png",
        altLogo: "Logo de HTML",
        escudo: "img/carta.png",
        escalaLogo: 2
    }
];

const fortalezas = [
    { nombre: "Comunicación", nivel: 88 },
    { nombre: "Compromiso", nivel: 95 },
    { nombre: "Trabajo en equipo", nivel: 90 },
    { nombre: "Adaptabilidad", nivel: 93 },
    { nombre: "Escucha activa", nivel: 91 }
];

document.addEventListener("DOMContentLoaded", () => {
    renderizarHabilidades();
    renderizarFortalezas();
});

function renderizarHabilidades() {
    const contenedor = document.getElementById("contenedorHabilidades");
    if (!contenedor) return;

    const fragmento = document.createDocumentFragment();

    habilidades.forEach((skill, indice) => {
        const col = document.createElement("div");
        col.className = "col d-flex justify-content-center habilidad-item";
        col.style.setProperty("--delay-entrada", `${indice * 90}ms`);

        const carta = document.createElement("div");
        carta.className = "carta-habilidad";

        const escalaLogo = skill.escalaLogo || 1;

        carta.innerHTML = `
        <img src="${skill.escudo}" alt="Escudo base para ${skill.nombre}" class="escudo-base">
        <div class="contenedor-logo-habilidad">
        <img src="${skill.logo}" alt="${skill.altLogo}" class="logo-habilidad" style="--escala-logo: ${escalaLogo};">
        </div>
        <span class="etiqueta-habilidad">${skill.nombre}</span>
        `;

        carta.addEventListener("mousemove", (evento) => {
            const rect = carta.getBoundingClientRect();
            const x = evento.clientX - rect.left;
            const y = evento.clientY - rect.top;
            const centroX = rect.width / 2;
            const centroY = rect.height / 2;

            const rotarY = ((x - centroX) / centroX) * 12;
            const rotarX = ((centroY - y) / centroY) * 12;

            carta.style.transform = `perspective(800px) rotateX(${rotarX.toFixed(2)}deg) rotateY(${rotarY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;
            carta.style.setProperty("--brillo-x", `${((x / rect.width) * 100).toFixed(1)}%`);
            carta.style.setProperty("--brillo-y", `${((y / rect.height) * 100).toFixed(1)}%`);
        });

        carta.addEventListener("mouseleave", () => {
            carta.style.transform = "";
            carta.style.setProperty("--brillo-x", "50%");
            carta.style.setProperty("--brillo-y", "50%");
        });

        col.appendChild(carta);
        fragmento.appendChild(col);
    });

    contenedor.appendChild(fragmento);

    const items = contenedor.querySelectorAll(".habilidad-item");
    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(
            (entradas, obs) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add("visible");
                        obs.unobserve(entrada.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        items.forEach((item) => observador.observe(item));
    } else {
        items.forEach((item) => item.classList.add("visible"));
    }
}

function renderizarFortalezas() {
    const contenedor = document.getElementById("contenedorFortalezas");
    if (!contenedor) return;

    const fragmento = document.createDocumentFragment();

    fortalezas.forEach((item) => {
        const nivelSeguro = Math.max(0, Math.min(100, Number(item.nivel) || 0));

        const col = document.createElement("div");
        col.className = "col d-flex justify-content-center";

        col.innerHTML = `
        <div class="tarjeta-fortaleza" data-nivel="${nivelSeguro}">
        <h3 class="nombre-fortaleza">${item.nombre}</h3>

        <div class="termometro-wrapper">
            <div class="escala-temperatura" aria-hidden="true">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
            </div>

            <div class="termometro-columna">
                <div class="tubo-termometro" role="meter" aria-label="${item.nombre}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${nivelSeguro}">
                    <div class="liquido-termometro"></div>
                </div>
                <div class="bulbo-termometro" aria-hidden="true"></div>
            </div>
        </div>
        </div>
        `;

        fragmento.appendChild(col);
    });

    contenedor.appendChild(fragmento);

    const animarTarjeta = (tarjeta) => {
        if (tarjeta.dataset.animado === "true") return;
        tarjeta.dataset.animado = "true";

        const objetivo = Number(tarjeta.dataset.nivel);
        const liquido = tarjeta.querySelector(".liquido-termometro");
        const contador = tarjeta.querySelector(".contador-temp");

        requestAnimationFrame(() => {
            liquido.style.height = `${objetivo}%`;
        });

        const duracion = 1050;
        const inicio = performance.now();

        const actualizarNumero = (ahora) => {
            const progreso = Math.min((ahora - inicio) / duracion, 1);
            const easeOut = 1 - Math.pow(1 - progreso, 3);
            contador.textContent = Math.round(easeOut * objetivo);

            if (progreso < 1) {
                requestAnimationFrame(actualizarNumero);
            } else {
                contador.textContent = objetivo;
            }
        };

        requestAnimationFrame(actualizarNumero);
    };

    const tarjetas = contenedor.querySelectorAll(".tarjeta-fortaleza");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(
            (entradas, obs) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        animarTarjeta(entrada.target);
                        obs.unobserve(entrada.target);
                    }
                });
            },
            { threshold: 0.25 }
        );

        tarjetas.forEach((t) => observador.observe(t));
    } else {
        tarjetas.forEach(animarTarjeta);
    }
}