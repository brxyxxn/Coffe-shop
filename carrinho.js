let carrinho = []

function toggleCarrinho() {
    const painel = document.getElementById('painel-carrinho');
    const overlay = document.getElementById('overlay-carrinho');
    painel.classList.toggle('aberto');
    overlay.classList.toggle('ativo');
}

function adicionarAoCarrinho(nome, preco, imgSrc) {
    const itemExistente = carrinho.find(item => item.nome === nome);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ nome, preco, imgSrc, quantidade: 1 });
    }

    atualizarCarrinho();
    abrirCarrinho();
}

function abrirCarrinho() {
    const painel = document.getElementById('painel-carrinho');
    const overlay = document.getElementById('overlay-carrinho');
    painel.classList.add('aberto');
    overlay.classList.add('ativo');
}


function alterarQuantidade(nome, delta) {
    const item = carrinho.find(i => i.nome === nome);
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        removerItem(nome);
        return;
    }

    atualizarCarrinho();
}

function removerItem(nome) {
    carrinho = carrinho.filter(i => i.nome !== nome);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    const totalEl = document.getElementById('total-carrinho');
    const badge = document.getElementById('badge-carrinho');

    lista.innerHTML = '';

    if (carrinho.length === 0) {
        lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio</p>';
        totalEl.textContent = 'Total: R$ 0,00';
        badge.style.display = 'none';
        return;
    }

    let total = 0;
    let totalItens = 0;

    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
        totalItens += item.quantidade;

        const div = document.createElement('div');
        div.classList.add('carrinho-item');
        div.innerHTML = `
         <img src="${item.imgSrc}" alt="${item.nome}">
         <div class="carrinho-item-info">
            <h4>${item.nome}</h4>
            <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
         </div>
         <div class="carrinho-item-controles">
            <button onclick="alterarQuantidade ('${item.nome}', -1)">-</button>
            <span>${item.quantidade}</span>
            <button onclick="alterarQuantidade ('${item.nome}', 1)">+</button>
         </div>
         <button class ="remover-item" onclick = "removerItem ('${item.nome}')">🗑</button>
         `;
        lista.appendChild(div);
    });

    totalEl.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;

    badge.textContent = totalItens;
    badge.style.display = 'flex';
}

function esvaziarCarrinho() {
    carrinho = []
    atualizarCarrinho();
}

function togglePesquisa() {
    const painel = document.getElementById('painel-pesquisa');
    const overlay = document.getElementById('overlay-pesquisa');
    const input = document.getElementById('input-pesquisa');
    const resultados = document.getElementById('resultados-pesquisa');
    
    painel.classList.toggle ('aberto')
    overlay.classList.toggle ('ativo')

    if (painel.classList.contains('aberto')) {
        input.focus();
    } else {
        input.value = '';
        resultados.innerHTML = '';
    }
}

function pesquisarMenu() {
    const termo = document.getElementById('input-pesquisa').value.toLowerCase();
    const resultados = document.getElementById('resultados-pesquisa');
    const boxes = document.querySelectorAll('.menu .box');

    resultados.innerHTML = '';

    if (termo.length === 0) {
        resultados.innerHTML = '<p class= "sem-resultados">Digite algo para buscar...</p>';
        return;
    }

    const encontrados = []
    boxes.forEach(box => {
        const nome = box.querySelector('h3').textContent;
        const img = box.querySelector('img').src;
        const preco = box.querySelector('.price').textContent.trim();
        if (nome.toLowerCase().includes(termo)) {
            encontrados.push({ nome, img, preco });
        }
    });

    if (encontrados.length === 0) {
        resultados.innerHTML = '<p class="sem-resultados">Nenhum item encontrado</p>'
        return;
    }

    encontrados.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('resultado-item');
        div.innerHTML = `
        <img src = "${item.img}" alt="${item.nome}">
        <div class="resultado-item-info">
            <h4>${item.nome}</h4>
            <span>${item.preco.split(' ')[0]}</span>
        </div>
    `;
        div.onclick = () => {
            adicionarAoCarrinho(item.nome, parseFloat(item.preco.replace('R$','').replace(',','.')), item.img);
            togglePesquisa();
        };
        resultados.appendChild(div);
    });
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        alert('Adicione itens ao carrinho antes de finalizar');
        return;
    }
    alert('Pedido finalizado com sucesso! Obrigado pela preferência ☕');
    carrinho = [];
    atualizarCarrinho();
    toggleCarrinho();
}