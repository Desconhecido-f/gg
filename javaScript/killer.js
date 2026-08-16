// Funções para cada killer (você pode replicar a lógica do trapper para os outros)
function knight() {
    // 1. Título e Descrição do Poder
    document.getElementById("KillerTitulo").innerText = "O Cavaleiro (The Knight)";
    document.getElementById("descricaoKiller1").innerHTML = "O Cavaleiro é um assassino estratégico, capaz de mandar seus fiéis Guardas caçarem Sobreviventes e danificarem objetos no campo de batalha. <br><br>"  + '<div class="bloco-info">' + '  <h4>NOME DO PODER:</h4>' +'  <p>Guardia Compagnia</p>' +'</div>' +'<div class="bloco-info">' +'  <h4>COMO FUNCIONA:</h4>' +'  <p><b>O Cavaleiro</b> tem 3 <b>Guardas</b> à sua disposição, invocando 1 por vez. Você pode comandar o <b>Guarda</b> a quebrar geradores,pallets e paredes destrutíveis ou comandar ele a patrulhar uma área, o <b>Guarda</b> patrulha a área percorrida por você durante a patrulha, e se encontrar um sobrevivente ele o perseguirá até acertar um ataque ou até acabar o tempo.</p>' +'</div>';

    // 2. Vantagens (Perks) do Cavaleiro
    document.getElementById("perkNome1").innerText = "NÃO HÁ ONDE SE ESCONDER";
    document.getElementById("perkDescricao1").innerHTML = "Sempre que você causar dano a um gerador, por 5 s, você vê as auras de Sobreviventes a até 24m de você.";
    
    document.getElementById("perkNome2").innerText = "FEITIÇO: ENFRENTAR A ESCURIDÃO";
    document.getElementById("perkDescricao2").innerHTML = "Sempre que você causar dano a um Sobrevivente, ele fica enfeitiçado e um totem simples acende.<br><br>A cada 25 s, outros sobreviventes fora do seu raio de terror gritam. Em seguida, você vê as Auras deles por 2 s.<br><br>Quando o sobrevivente enfeitiçado é derrubado ou saudável, o totem Enfeitiçado se apaga.";
    
    document.getElementById("perkNome3").innerText = "SOBERBA";
    document.getElementById("perkDescricao3").innerHTML = "Sempre que você for atordoado por um sobrevivente, ele recebe <b style='color: #FF6600;'>Exposto</b> por 30 . Tempo de recarga: 20 s.";

    document.querySelector("#perkImagem1 img").src = "../imagem/perks/knight/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/knight/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/knight/perk3.png";

    // 3. História
    document.getElementById("titulo").innerText = "Origem: Tarhos Kovács";
    document.getElementById("texto").innerText = "Tarhos Kovács foi um mercenário implacável na Hungria do século XIV. Junto com seus fieis companheiros de armas, ele semeou o terror por onde passou a serviço de nobres gananciosos, até ser tragado pela Névoa da Entidade.";
}

function doctor() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "O Doutor";

    document.getElementById("descricaoKiller1").innerHTML = "O Cavaleiro é um assassino estratégico, capaz de mandar seus fiéis Guardas caçarem Sobreviventes e danificarem objetos no campo de batalha. <br><br>"  + '<div class="bloco-info">' + '  <h4>NOME DO PODER:</h4>' +'  <p>Guardia Compagnia</p>' +'</div>' +'<div class="bloco-info">' +'  <h4>COMO FUNCIONA:</h4>' +'  <p><b>O Cavaleiro</b> tem 3 <b>Guardas</b> à sua disposição, invocando 1 por vez. Você pode comandar o <b>Guarda</b> a quebrar geradores,pallets e paredes destrutíveis ou comandar ele a patrulhar uma área, o <b>Guarda</b> patrulha a área percorrida por você durante a patrulha, e se encontrar um sobrevivente ele o perseguirá até acertar um ataque ou até acabar o tempo.</p>' +'</div>';

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "Pressão esmagadora";
    document.getElementById("perkDescricao1").innerHTML = "Sempre que um sobrevivente usa um item a 32 m de você, ele recebe <strong id='exaustao'>Exaustão</strong> por 15 segundos.<br>Sempre que um sobrevivente a 32 m de você recebe <strong>Exaustão</strong>, você vê a aura do sobrevivente com <strong>Exaustão</strong> mais próximo por 4 segundos. Tempo de recarga: 25 segundos";
    
    document.getElementById("perkNome2").innerText = "Monitore e abuse";
    document.getElementById("perkDescricao2").innerHTML = "Enquanto persegue um sobrevivente, seu raio de terror é 15% maior.<br>Enquanto não persegue um sobrevivente, seu raio de terror é 25% menor";
    
    document.getElementById("perkNome3").innerText = "Sobrecarga";
    document.getElementById("perkDescricao3").innerHTML = "Sempre que você causa dano a um gerador:<br>Sua velocidade de regresso aumenta de 85% para 130% ao longo dos próximos 30 segundos.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/doctor/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/doctor/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/doctor/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function hag() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "A Bruxa";
    document.getElementById("descricaoKiller1").innerHTML = "O Cavaleiro é um assassino estratégico, capaz de mandar seus fiéis Guardas caçarem Sobreviventes e danificarem objetos no campo de batalha. <br><br>"  + '<div class="bloco-info">' + '  <h4>NOME DO PODER:</h4>' +'  <p>Guardia Compagnia</p>' +'</div>' +'<div class="bloco-info">' +'  <h4>COMO FUNCIONA:</h4>' +'  <p><b>O Cavaleiro</b> tem 3 <b>Guardas</b> à sua disposição, invocando 1 por vez. Você pode comandar o <b>Guarda</b> a quebrar geradores,pallets e paredes destrutíveis ou comandar ele a patrulhar uma área, o <b>Guarda</b> patrulha a área percorrida por você durante a patrulha, e se encontrar um sobrevivente ele o perseguirá até acertar um ataque ou até acabar o tempo.</p>' +'</div>';

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "Feitiço: devorar esperança:";
    document.getElementById("perkDescricao1").innerText = "Quando a partida começa, um totem simples acende.\n\nSempre que um sobrevivente é desenganchado enquanto você estiver a pelo menos 24 m de distância, receba 1 ponto de progressão, podendo acumular até 5.\n\n";

    const lista3 = document.getElementById("perkDescricao1");
    const novoItem3 = document.createElement("li");
    const novoItem4 = document.createElement("li");
    const novoItem5 = document.createElement("li");
    novoItem3.innerHTML = "2 ponto de progressão | 10 segundos após enganchar um sobrevivente, receba 5% de <strong>celeridade</strong> por 10 segundos.<br><br>";
    novoItem4.innerHTML = "3 pontos de progressão | Os sobreviventes recebem <strong>exposto.</strong><br><br>"
    novoItem5.innerHTML = "5 pontos de progressão | Você pode matar sobreviventes derrubados."
    lista3.appendChild(novoItem3);
    lista3.appendChild(novoItem4);
    lista3.appendChild(novoItem5);
    
    document.getElementById("perkNome2").innerText = "Feitiço: arruinar:";
    document.getElementById("perkDescricao2").innerText = "Quando a partida começa, um totem simples acende.\n\nEnquanto um gerador não for reparado, ele regride com 150% de velocidade.";
    
    document.getElementById("perkNome3").innerText = "Feitiço: o terceiro selo:";
    document.getElementById("perkDescricao3").innerHTML = "Quando a partida começa, um totem simples acende.<br><br>Sempre que você causar dano a um sobrevivente, ele ganha <strong>cegueira</strong>.<br><br>Este efeito é aplicado em até 4 sobreviventes.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/hag/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/hag/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/hag/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function hillbilly() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "O Caipira";
    document.getElementById("descricaoKiller1").innerHTML = "Um Assassino de alta mobilidade, capaz de cobrir grandes distâncias em um curto espaço de tempo e derrubar Sobreviventes Instantaneamente com sua motosserra.<br><br><h4>NOME DO PODER:</H4> Motosserra.<br><br>";

    const lista1 = document.getElementById("descricaoKiller1");
    const novoItem1 = document.createElement("li");
    novoItem1.innerHTML = "<h4>COMO FUNCIONA:</h4> Ao ativar a <b>Motosserra</b>, o <b>Caipira</b> ganha uma velocidade absurda. Ao acertar um Sobrevivente, a vítima é colocada no estado “morribundo” e se acertar uma pallet ou parede destrutível ela é destruída.<br><b>Depois da Habilidade Secundária, Habilidade: Sobremarcha</b>, for carregada o <b>Caipira</b> fica ainda mais rápido e a <b>Motosserra</b> dura mais tempo.";
    lista1.appendChild(novoItem1);

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "RESISTÊNCIA";
    document.getElementById("perkDescricao1").innerText = "enquanto não estiver carregando um sobrevivente, atordoamentos causados por barricadas são 50% mais curtos.";
    
    document.getElementById("perkNome2").innerText = "NASCIDO DA LUZ";
    document.getElementById("perkDescricao2").innerText = "Sempre que um sobrevivente tentar cegar você, veja a aura dele por 10 segundos.\n\nVocê não pode ficar cego";
    
    document.getElementById("perkNome3").innerText = "APRIMORADOR";
    document.getElementById("perkDescricao3").innerText = " a primeira vez que cada gerador alcançar 70% de progressão:\n\n";
    const lista2 = document.getElementById("perkDescricao3");
    const novoItem2 = document.createElement("li");
    novoItem2.innerHTML = "Você recebe <b style='color: #00FFFF'>Indetectável</b> por 16s.";
    const novoItem3 = document.createElement("li");
    novoItem3.innerHTML = "Você recebe um alerta.";
    lista2.appendChild(novoItem2);
    lista2.appendChild(novoItem3);
    
    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/hillbilly/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/hillbilly/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/hillbilly/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function huntress() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "A Caçadora";
    document.getElementById("descricaoKiller1").innerHTML = "<strong>Nome: </strong>machadinha de caça.<br><br>Uma habilidade ensinada pela mãe dela e desenvolvida na natureza. A caçadora consegue arremessar machadinhas com uma precisão mortal.";

    const lista1 = document.getElementById("lista1");
    const novoItem1 = document.createElement("li");
    const novoItem2 = document.createElement("li");
    const novoItem3 = document.createElement("li");
    novoItem1.innerHTML = "Começa a partida com 7 machadinhas.<br>";
    novoItem2.innerHTML = "Carregue o arremesso para a velocidade máxima de arremesso.<br>"
    novoItem3.innerHTML = "Recuperei as machadinhas nos armários."
    lista1.appendChild(novoItem1);
    lista1.appendChild(novoItem2);
    lista1.appendChild(novoItem3);

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerHTML = "<strong>Besta da caça</strong>";
    document.getElementById("perkDescricao1").innerText = "sempre que você receber sede de sangue, ganhe indetectável por 40 segundos.";
    
    document.getElementById("perkNome2").innerHTML = "<strong>Feitiço: canção de ninar da caçadora</strong>";
    document.getElementById("perkDescricao2").innerHTML = "quando a partida começar, um totem simples acende. <br>Sempre que você enganchar um sobrevivente, receba 1 ponto de progressão. Para cada ponto de progressão, o aviso de teste de perícia básico aparece depois e as zonas de sucesso são menores.<br>Quando estiver 5 pontos de progresso, testes de perícia básico não aparecem.<br>Sempre que um sobrevivente falhar em um teste de perícia básico, ele perdeu 6% mais progresso.";
    
    document.getElementById("perkNome3").innerHTML = "Instinto territorial";
    document.getElementById("perkDescricao3").innerText = "sempre que um sobrevivente entrar no porão, enquanto você estiver a 24 m dele, você pode ver a aura dele por 6 segundos. Tempo de recarga: 45 segundos";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/huntress/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/huntress/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/huntress/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
}

function twins() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "Os Gêmeos";
    document.getElementById("descricaoKiller1").innerHTML= "Par de assassinos que podem se dividir e caçar em dupla por meio do poder <b>Vínculo de Sangue</b>.<br><br><h4>NOME DO PODER:</h4> Vínculo de Sangue<br><br><h4>COMO FUNCIONA:</h4><b>Os Gêmeos</b> se separem. Controlando o <b>Victor</b> ele dá um salto e, se acertar um Sobrevivente e não estiver ferido, o Victor fica agarrado no Sobrevivendo, porém, se estiver ferido, o Sobrevivente é derrubado. Ao voltar o controle pro corpo central <b> (Charlotte)</b> ou durante poucos segundos após errar a investida com o <b>Victor</b> os Sobreviventes podem chutá-lo, se isso acontecer, ele volta para a sua irmã e após alguns minutos ele poderá ser solto novamente.";
    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "ACUMULADOR";
    document.getElementById("perkDescricao1").innerHTML = "Quando a partida começa 2 baús adicionais aparecem.<br><br>Sempre que um Sobrevivente pega um item ou começa a destrancar um baú a até 64m de você, você recebe um alerta.";
    
    document.getElementById("perkNome2").innerText = "OPRESSÃO";
    document.getElementById("perkDescricao2").innerHTML = "Sempre que você causa dano a um gerador, até 4 outros geradores começam a regredir. Sobreviventes que estiverem reparando-os recebem um <b>Teste de Perícia Especial</b>. Tempo de recarga: 35s";
    
    document.getElementById("perkNome3").innerText = "COUP DE GRÂCE";
    document.getElementById("perkDescricao3").innerHTML = "Sempre que um gerador é concluído, ganhe 2 Pontos de Progressão, podendo acumular até 5.<br><br>Sempre que você dá ataques de investida, gaste 1 Ponto de Progressão para torná-lo 80% mais longo.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/twins/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/twins/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/twins/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function nurse() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "The Trapper (O Caçador)";
    document.getElementById("descricaoKiller1").innerText = "O Canibal começa a partida com 3 cargas. Aperte e segure o botão de poder para conseguir uma carga e desferir um ataque de motosserra capaz de atingir vários alvos. Os sobreviventes atingidos pelo ataque de motosserra entram no estado morrendo. Acertar uma barricada caída ou parede destrutível irá quebrá-la com especial.";
    document.getElementById("descricaoKillerLista1.1").innerText = "Use uma carga para prolongar a duração do ataque de motosserra, mas isso aumentará um pouco o tempo de recarga da habilidade."
    document.getElementById("descricaoKillerLista1.2").innerText = "As cargas de motosserra se reabastecem quando a motosserra não está em uso."
    document.getElementById("descricaoKiller2").innerText = "O medidor de ataque de raiva enche lentamente ao acelerar a motosserra. Quando o medidor fica cheio, ou ao colidir com um objeto durante um ataque de motosserra,o Canibal sofre um ataque de raiva. O ataque de raiva causa dano a todos os sobreviventes ao redor e os deixa no estado morrendo."
    document.getElementById("descricaoKillerLista2.1").innerText = "A duração do ataque de raiva aumenta a cada carga usada durante o ataque de motosserra. As cargas restantes são perdidas."
    document.getElementById("descricaoKillerLista2.2").innerText = "Durante um ataque de raiva, a velocidade de movimento diminuí."
    document.getElementById("descricaoKillerLista2.3").innerText = "O medidor de ataque de raiva diminui quando a motosserra não está em uso e se esgota por completo durante o ataque de motosserra."

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "Presença Obnóxia";
    document.getElementById("perkDescricao1").innerText = "Sua mera presença causa instabilidade. Sobreviventes no seu Raio de Terror têm mais Testes de Perícia.";
    
    document.getElementById("perkNome2").innerText = "Força Brutal";
    document.getElementById("perkDescricao2").innerText = "Sua grande força permite que você quebre barricadas e geradores 20% mais rápido.";
    
    document.getElementById("perkNome3").innerText = "Agitação";
    document.getElementById("perkDescricao3").innerText = "Ao carregar um Sobrevivente, sua velocidade de movimento aumenta em 18%.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/nurse/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/nurse/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/nurse/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function plague() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "Praga";
    document.getElementById("descricaoKiller1").innerHTML = 'Uma assassina devota, capaz de infectar Sobreviventes a um curto raio de distância usando seu poder, a <b>Punição do Mal</b>. Os Sobreviventes contaminados correm o risco de ficar feridos ou Quebrados, a menos que encontrem uma maneira de se curar em uma <b>Peça da Devoção</b>.<br><br>' +
    '<div class="bloco-info">' +
    '  <h4>NOME DO PODER:</h4>' +
    '  <p>Puração do Mal</p>' +
    '</div>' +
    '<div class="bloco-info">' +
    '  <h4>COMO FUNCIONA:</h4>' +
    '  <p>Ao segurar o botão da habilidade você carrega o vômito e ao lançá-lo e acertá-lo em algum Sobrevivente, ele ficará infectado e, se não se limpar, receberá um dano e o efeito de Quebrado.<br><br>' +
    '  Se o sobrevivente se limpar numa <b>Peça da Devoção</b> ele a deixará suja com sangue e, ao pegar o sangue, o seu vômito fere o Sobrevivente caso acertar o Sobrevivente.</p>' +
    '</div>';

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "INTERNAÇÃO CORROMPIDA";
    document.getElementById("perkDescricao1").innerText = "Quando a partida começa, os 3 geradores mais distantes de você ficam bloqueados por 120 s ou até um Sobrevivente ser derrubado.";
    
    document.getElementById("perkNome2").innerText = "PAVOR CONTAGIANTE";
    document.getElementById("perkDescricao2").innerText = "Sempre que um Sobrevivente for derrubado, Sobrevivente em seu Raio de Terror gritam e você recebe um alerta por 6 s.";
    
    document.getElementById("perkNome3").innerText = "DEVOÇÃO SOMBRIA";
    document.getElementById("perkDescricao3").innerHTML = "Quando a Obsessão receber dano, por 45 s:<br><br>";

    const lista5 = document.getElementById("perkDescricao3");
    const novoItem1 = document.createElement("li");
    novoItem1.innerHTML = "Seu Raio de Terror é definido para 40m;";
    const novoItem2 = document.createElement("li");
    novoItem2.innerHTML = "A Obsessão fica com seu Raio de Terror;";
    const novoItem3 = document.createElement("li");
    novoItem3.innerHTML = "Você recebe <b style='color: #00FFFF'>Indetectável</b>.";
    lista5.appendChild(novoItem1);
    lista5.appendChild(novoItem2);
    lista5.appendChild(novoItem3);

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/plague/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/plague/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/plague/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function trapper() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "O Caçador";
    document.getElementById("descricaoKiller1").innerHTML = "Evan MacMillan, herdeiro de uma rica família industrial. Foi criado sob a influência brutal do pai e acabou se tornando um homem violento, ligado a torturas e assassinatos nos domínios da família.<br><br>" + '<div class="bloco-info">' + '  <h4>NOME DO PODER:</h4>' +'  <p>Armadilha de Urso</p>' +'</div>' +'<div class="bloco-info">' +'  <h4>COMO FUNCIONA:</h4>' +'  <p><b>O Caçador</b> começa a partida com algumas armadilhas e pode coletar outras espalhadas pelo chão.<b>O Caçador</b> pode armá-las em qualquer lugar (geralmente em grama alta, atrás de janelas ou perto de paletes).<br><br>Se um Sobrevivente pisar na armadilha, ele fica <b>preso, ferido e imóvel</b>. O Sobrevivente precisa tentar se libertar sozinho (há uma chance de sucesso a cada tentativa) ou esperar um aliado salvá-lo. Se o <b>Caçador</b> chegar antes, ele pode coletar o Sobrevivente diretamente da armadilha.</p>' +'</div>';

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "Agitação";
    document.getElementById("perkDescricao1").innerHTML = "Ao carregar um Sobrevivente:<br><br>";
    const lista1 = document.getElementById("perkDescricao1");
    const novoItem1 = document.createElement("li");
    novoItem1.innerHTML = "Você recebe 18% de Celeridade;"
    const novoItem2 = document.createElement("li");
    novoItem2.innerHTML = "seu Raio de Terror é 12m maior."
    lista1.appendChild(novoItem1);
    lista1.appendChild(novoItem2);

    
    document.getElementById("perkNome2").innerText = "FORÇA BRUTAL";
    document.getElementById("perkDescricao2").innerText = "Seu ataque básico quebra barricada e paredes destrutíveis e danifica geradores 20% mais rápido.";
    
    document.getElementById("perkNome3").innerText = "PREENÇA DESCONCERTANTE";
    document.getElementById("perkDescricao3").innerText = "Sobreviventes dentro do seu Raio de Terror recebem 10% a mais de Teste de Perícia Básico.<br><br>A zona boa de Teste de Perícia é 60% menor.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/trapper/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/trapper/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/trapper/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

function wraith() {
    // 1. Título e Descrições Gerais
    document.getElementById("KillerTitulo").innerText = "The Trapper (O Caçador)";
    document.getElementById("descricaoKiller1").innerHTML = "Um assassino furtivo, capaz de se esconder e se revelar ao soar do seu Sino da Lamentação<br><br>" + '<div class="bloco-info">' + '  <h4>NOME DO PODER:</h4>' +'  <p>Sino de Lamento</p>' +'</div>' +'<div class="bloco-info">' +'  <h4>COMO FUNCIONA:</h4>' +'  <p>Ao tocar seu sino, o Espectro entra ou sai do Modo Invisível<br>Enquanto invisível, ele se move muito mais rápido e seu Raio de Terror e luz vermelha desaparecem completamente. Ele não pode atacar enquanto estiver invisível; ele precisa tocar o sino novamente para aparecer. Logo após reaparecer, ele ganha uma breve e poderosa arrancada de velocidade para desferir o golpe.</p>' +'</div>';

    // Se quiser adicionar a imagem do assassino (buscando a tag img dentro da td):
    // document.querySelector(".info img").src = "imagem/killers/trapper.png";

    // 2. Perks (Nome e Descrição)
    document.getElementById("perkNome1").innerText = "CÃO DE CAÇA";
    document.getElementById("perkDescricao1").innerText = "Poça de Sangue brilham mais e duram 4s a mais.";
    
    document.getElementById("perkNome2").innerText = "PREDADOR";
    document.getElementById("perkDescricao2").innerText = "Quando parar de perseguir um Sobrevivente, você vê a aura dele por 4s.Tempo de recarga:40s.";
    
    document.getElementById("perkNome3").innerText = "NASCIDO DAS SOMBRAS";
    document.getElementById("perkDescricao3").innerHTML= "Após ficar cego, receba 10% da <b style='color: #00FFFF'>Celeridade</b> por 10s.";

    // Para alterar as imagens das Perks:
    document.querySelector("#perkImagem1 img").src = "../imagem/perks/wraith/perk1.png";
    document.querySelector("#perkImagem2 img").src = "../imagem/perks/wraith/perk2.png";
    document.querySelector("#perkImagem3 img").src = "../imagem/perks/wraith/perk3.png";

    // 3. História (Origem e Reino)
    document.getElementById("titulo").innerText = "Origem: Evan MacMillan";
    document.getElementById("texto").innerText = "Evan MacMillan idolatrava seu pai. Não era apenas o herdeiro de uma grande fortuna, mas também o executor das vontades mais sombrias de seu progenitor na propriedade MacMillan.";
    
    
}

document.addEventListener("DOMContentLoaded", function() {
    // 1. Pega os parâmetros da URL (ex: ?killer=trapper)
    const parametros = new URLSearchParams(window.location.search);
    const killerEscolhido = parametros.get('killer');

    // 2. Cria um mapeamento associando o nome do parâmetro à função correspondente
    const listaDeKillers = {
        "knight": knight,
        "doctor": doctor,
        "hag": hag,
        "hillbilly": hillbilly,
        "huntress": huntress,
        "twins": twins,
        "nurse": nurse,
        "plague": plague, // mapeia 'plague' para a função 'plague' que você criou
        "trapper": trapper,
        "wraith": wraith
    };

    // 3. Verifica se o killer existe na lista e executa a função dele
    if (killerEscolhido && listaDeKillers[killerEscolhido]) {
        listaDeKillers[killerEscolhido]();
    } else {
        // Se não encontrar ou não passar nada na URL, carrega o Trapper por padrão
        trapper();
    }
});