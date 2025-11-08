
const alternadorTema = document.getElementById('alternadorTema');
const iconeTemaClaro = document.querySelector('.icone-tema-claro');
const iconeTemaEscuro = document.querySelector('.icone-tema-escuro');


const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'escuro') {
    document.documentElement.setAttribute('data-tema', 'escuro');
    if (iconeTemaClaro && iconeTemaEscuro) {
        iconeTemaClaro.style.display = 'none';
        iconeTemaEscuro.style.display = 'block';
    }
}


if (alternadorTema) {
    alternadorTema.addEventListener('click', () => {
        const temaAtual = document.documentElement.getAttribute('data-tema');

        if (temaAtual === 'escuro') {
            document.documentElement.removeAttribute('data-tema');
            localStorage.setItem('tema', 'claro');
            if (iconeTemaClaro && iconeTemaEscuro) {
                iconeTemaClaro.style.display = 'block';
                iconeTemaEscuro.style.display = 'none';
            }
        } else {
            document.documentElement.setAttribute('data-tema', 'escuro');
            localStorage.setItem('tema', 'escuro');
            if (iconeTemaClaro && iconeTemaEscuro) {
                iconeTemaClaro.style.display = 'none';
                iconeTemaEscuro.style.display = 'block';
            }
        }
    });
}

const hamburguer = document.querySelector('.hamburguer');
const menuNav = document.querySelector('.menu-nav');

if (hamburguer) {
    hamburguer.addEventListener('click', () => {
        menuNav.classList.toggle('ativo');

       
        hamburguer.classList.toggle('ativo');
    });

    document.querySelectorAll('.menu-nav a').forEach(link => {
        link.addEventListener('click', () => {
            menuNav.classList.remove('ativo');
            hamburguer.classList.remove('ativo');
        });
    });
}


const formularioContato = document.getElementById('formularioContato');
const mensagemFormulario = document.getElementById('mensagemFormulario');

if (formularioContato) {
    formularioContato.addEventListener('submit', (e) => {
        e.preventDefault();

       
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        
        if (nome.trim() === '' || email.trim() === '' || mensagem.trim() === '') {
            mostrarMensagem('Por favor, preencha todos os campos!', 'erro');
            return;
        }

       
        if (!validarEmail(email)) {
            mostrarMensagem('Por favor, insira um email válido!', 'erro');
            return;
        }

       
        const dadosContato = {
            nome: nome,
            email: email,
            mensagem: mensagem,
            data: new Date().toISOString()
        };

        
        let mensagensArmazenadas = localStorage.getItem('mensagensContato');
        let arrayMensagens = mensagensArmazenadas ? JSON.parse(mensagensArmazenadas) : [];

        
        arrayMensagens.push(dadosContato);

        
        localStorage.setItem('mensagensContato', JSON.stringify(arrayMensagens));

        
        mostrarMensagem(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Em breve entrarei em contato.`, 'sucesso');

        
        formularioContato.reset();
    });
}


function mostrarMensagem(mensagem, tipo) {
    mensagemFormulario.textContent = mensagem;
    mensagemFormulario.className = `mensagem-formulario ${tipo}`;

    
    setTimeout(() => {
        mensagemFormulario.style.display = 'none';
        mensagemFormulario.className = 'mensagem-formulario';
    }, 5000);
}


function validarEmail(email) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}


document.querySelectorAll('a[href^="#"]').forEach(ancora => {
    ancora.addEventListener('click', function (e) {
        e.preventDefault();
        const alvo = document.querySelector(this.getAttribute('href'));
        if (alvo) {
            alvo.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


const opcoesObservador = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.style.opacity = '1';
            entrada.target.style.transform = 'translateY(0)';
        }
    });
}, opcoesObservador);


document.querySelectorAll('.card-habilidade').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observador.observe(card);
});


function efeitoDigitacao(elemento, texto, velocidade = 100) {
    let i = 0;
    elemento.textContent = '';

    function digitar() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(digitar, velocidade);
        }
    }

    digitar();
}


const tituloAreaPrincipal = document.querySelector('.area-principal h1');
if (tituloAreaPrincipal) {
    const textoOriginal = tituloAreaPrincipal.textContent;
    window.addEventListener('load', () => {
        efeitoDigitacao(tituloAreaPrincipal, textoOriginal, 80);
    });
}


function atualizarContadorVisitas() {
    let visitas = localStorage.getItem('contagemVisitas');
    if (visitas === null) {
        visitas = 0;
    }
    visitas = parseInt(visitas) + 1;
    localStorage.setItem('contagemVisitas', visitas);
}


atualizarContadorVisitas();


const anoAtual = new Date().getFullYear();
const textoRodape = document.querySelector('footer p');
if (textoRodape) {
    textoRodape.textContent = `© ${anoAtual} Gabriel - Todos os direitos reservados`;
}

console.log(' Portfólio carregado com sucesso!');
