/*
AF - Avaliação Final - Linguagens de Programação
Tema do Projeto: Vida Animal - Répteis
Aluno 1: Lucas Antonio dos Santos - RA: 251577
Aluno 2: Thalita Cristina Fim Ricardo - RA: 252146
Professor: Abimael de Oliveira
Data de entrega: 07/06
*/

document.addEventListener("DOMContentLoaded", () => {
    
    const btnTema = document.querySelector('#btnTema');
    
    if (btnTema) {
        btnTema.addEventListener('click', function() {
            document.body.classList.toggle('tema-escuro');
            
            if(document.body.classList.contains('tema-escuro')) {
                btnTema.textContent = "Modo Claro";
            } else {
                btnTema.textContent = "Modo Escuro";
            }
        });
    }

    const btnTopo = document.querySelector('#btnTopo');

    if (btnTopo) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                btnTopo.classList.add('mostrar');
            } else {
                btnTopo.classList.remove('mostrar');
            }
        });

        btnTopo.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const formulario = document.querySelector('#formContato');

    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault();

            const nome = document.querySelector('#nome').value.trim();
            const email = document.querySelector('#email').value.trim();
            const assunto = document.querySelector('#assunto').value;
            const mensagem = document.querySelector('#mensagem').value.trim();

            if (nome === '' || email === '' || assunto === '' || mensagem === '') {
                alert('Atenção: Por favor, preencha todos os campos obrigatórios corretamente.');
            } else {
                alert(`Obrigado, ${nome}! Sua mensagem sobre "${assunto}" foi enviada com sucesso!`);
                formulario.reset();
            }
        });
    }
});