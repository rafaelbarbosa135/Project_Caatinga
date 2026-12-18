(function () {
    "use strict";
    var raiz = document.documentElement;
    raiz.classList.add("js");

    /* Menu em telas pequenas */
    var botao = document.querySelector(".topo__menu");
    var nav = document.getElementById("navegacao");
    function fecharMenu() {
        botao.setAttribute("aria-expanded", "false");
        nav.classList.remove("aberto");
        botao.textContent = "Menu";
    }
    botao.addEventListener("click", function () {
        var abrir = botao.getAttribute("aria-expanded") !== "true";
        if (!abrir) { fecharMenu(); return; }
        botao.setAttribute("aria-expanded", "true");
        nav.classList.add("aberto");
        botao.textContent = "Fechar";
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) fecharMenu(); });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("aberto")) { fecharMenu(); botao.focus(); }
    });

    /* Revelação durante a rolagem (desligada para quem reduz movimento) */
    var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!semMovimento && "IntersectionObserver" in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.remove("aguardando");
                    observador.unobserve(entrada.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px" });
        document.querySelectorAll(".revelar").forEach(function (el) {
            if (el.getBoundingClientRect().top > window.innerHeight) {
                el.classList.add("aguardando");
                observador.observe(el);
            }
        });
    }

    /* Prévia local da foto. Nada é enviado ao servidor. */
    var form = document.querySelector("[data-envio]");
    if (!form) return;
    var area = form.querySelector("[data-area]");
    var previa = form.querySelector("[data-previa]");
    var convite = form.querySelector("[data-convite]");
    var estado = form.querySelector("[data-estado]");
    var remover = form.querySelector("[data-remover]");
    var campos = form.querySelectorAll("[data-arquivo]");
    var endereco = null;

    function limpar(mensagem) {
        if (endereco) URL.revokeObjectURL(endereco);
        endereco = null;
        previa.hidden = true;
        previa.removeAttribute("src");
        convite.hidden = false;
        remover.hidden = true;
        campos.forEach(function (c) { c.value = ""; });
        estado.textContent = mensagem || "Nenhuma foto selecionada.";
    }

    function mostrar(arquivo) {
        if (!arquivo) return;
        if (!arquivo.type.startsWith("image/")) {
            limpar("Esse arquivo não é uma imagem. Escolha uma foto em JPG, PNG ou WebP.");
            return;
        }
        if (endereco) URL.revokeObjectURL(endereco);
        endereco = URL.createObjectURL(arquivo);
        previa.onload = function () {
            previa.hidden = false;
            convite.hidden = true;
            remover.hidden = false;
            estado.textContent = "Foto selecionada: " + arquivo.name;
        };
        previa.onerror = function () {
            limpar("O navegador não conseguiu abrir essa imagem. Tente JPG, PNG ou WebP.");
        };
        previa.src = endereco;
    }

    campos.forEach(function (campo) {
        campo.addEventListener("change", function () { mostrar(campo.files[0]); });
    });
    remover.addEventListener("click", function () { limpar(); campos[0].focus(); });
    ["dragenter", "dragover"].forEach(function (tipo) {
        area.addEventListener(tipo, function (e) { e.preventDefault(); area.classList.add("sobre-area"); });
    });
    ["dragleave", "drop"].forEach(function (tipo) {
        area.addEventListener(tipo, function (e) { e.preventDefault(); area.classList.remove("sobre-area"); });
    });
    area.addEventListener("drop", function (e) { mostrar(e.dataTransfer.files[0]); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
})();
