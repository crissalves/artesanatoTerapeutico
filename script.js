// --- BIBLIOTECA DE CENÁRIOS (sem alterações) ---
const storySequence = [
    { id: 'start_1', text: "Você senta-se perante a matéria-prima. A jornada criativa começa agora. O silêncio da sala parece...", choices: [ { text: "Calmo e acolhedor.", effects: { stress: 5, depression: 2, anxiety: 2 }, log: "Iniciou o processo sentindo-se calmo e acolhido." }, { text: "Pesado e cheio de expectativas.", effects: { stress: 15, anxiety: 20 }, log: "Relatou sentir o peso da expectativa no início da jornada." }, { text: "Vazio e um pouco solitário.", effects: { depression: 20, anxiety: 5 }, log: "Expressou uma sensação de vazio e solidão ao começar." } ]},
    { id: 'neutral_2', text: "O cheiro do material (madeira, tinta, tecido) preenche o ar. Essa sensação fá-lo sentir-se...", choices: [ { text: "Nostálgico, lembrando-me de outras épocas.", effects: { depression: 5, anxiety: 2 }, log: "Conectou-se com memórias através dos sentidos." }, { text: "Presente. Ancorado no aqui e agora.", effects: { stress: 1, anxiety: 1 }, log: "Usou os sentidos para se ancorar no momento presente." }, { text: "Produtivo. É o cheiro do progresso.", effects: { stress: 2, depression: 2 }, log: "Associou o cheiro do material a um sentimento de produtividade." } ]},
    { id: 'anxiety_1', text: "A sua mente começa a divagar. Pensamentos sobre o futuro, sobre outras tarefas, invadem o seu espaço criativo.", choices: [ { text: "Sinto uma inquietação, uma vontade de fazer outra coisa.", effects: { anxiety: 20, stress: 10 }, log: "Descreveu uma mente inquieta e com dificuldade de foco." }, { text: "Observo os pensamentos como nuvens e volto a focar-me no material.", effects: { anxiety: 2 }, log: "Praticou a atenção plena para lidar com pensamentos ansiosos." }, { text: "Paro o que estou a fazer e pego no telemóvel para me distrair.", effects: { anxiety: 5, depression: 10 }, log: "Recorreu a uma distração digital para aliviar a ansiedade." } ]},
    { id: 'stress_1', text: "Você comete um pequeno erro. Uma linha torta, um nó mal feito. A sua reação imediata é:", choices: [ { text: "Frustração. Uma vontade de desistir ou recomeçar.", effects: { stress: 20, anxiety: 10 }, log: "Lidou com um erro sentindo forte frustração." }, { text: "Paciência. É uma oportunidade para improvisar.", effects: { stress: 2, anxiety: 1 }, log: "Encarou um erro como uma oportunidade de aprendizado." }, { text: "Indiferença. A energia para me importar com detalhes sumiu.", effects: { stress: 5, depression: 20 }, log: "Mostrou-se indiferente a um erro, indicando distanciamento." } ]},
    { id: 'positive_1', text: "Você entra num estado de 'flow'. As horas passam sem que você perceba. Ao emergir, você sente:", choices: [ { text: "Uma paz profunda e uma satisfação silenciosa.", effects: {}, log: "Experimentou um estado de 'flow', resultando numa sensação de paz." }, { text: "Energizado e orgulhoso do que conseguiu produzir.", effects: {}, log: "Sentiu-se energizado e orgulhoso após um período de foco intenso." }, { text: "Um pouco aéreo, como se estivesse a voltar de outro mundo.", effects: { anxiety: 5 }, log: "Descreveu a saída do 'flow' como uma transição desconcertante." } ]},
    { id: 'depress_4', text: "A inspiração inicial que o moveu parece ter desaparecido. O projeto agora parece mais uma obrigação.", choices: [ { text: "Lembro-me do porquê de ter começado e tento reacender essa chama.", effects: { depression: 2, stress: 5 }, log: "Procurou ativamente se reconectar com a sua motivação inicial." }, { text: "Continuo a trabalhar mecanicamente, sem a paixão do início.", effects: { depression: 20 }, log: "Continuou o projeto de forma mecânica, sem paixão." }, { text: "Deixo o projeto de lado por uns dias, esperando que a vontade volte.", effects: { depression: 15 }, log: "Decidiu afastar-se do projeto, esperando um retorno da motivação." } ]},
    { id: 'stress_4', text: "Você sente uma dor nas costas ou no pescoço devido à má postura durante o trabalho.", choices: [ { text: "Ignoro a dor e continuo. Tenho de terminar isto.", effects: { stress: 20, anxiety: 5 }, log: "Ignorou o desconforto físico para continuar a trabalhar." }, { text: "Levanto-me, alongo o corpo e ajusto a minha cadeira.", effects: { stress: 1 }, log: "Cuidou do seu bem-estar físico fazendo uma pausa para alongar." }, { text: "Uso a dor como desculpa para parar por hoje.", effects: { stress: 5, depression: 15 }, log: "Usou a dor física como uma razão para procrastinar." } ]},
    { id: 'neutral_3', text: "Você coloca uma música para tocar enquanto trabalha. A escolha da trilha sonora é...", choices: [ { text: "Energética e animada, para me manter motivado.", effects: { stress: 2, depression: 1 }, log: "Usou a música como uma ferramenta para aumentar a sua energia e motivação." }, { text: "Calma e instrumental, para ajudar na concentração.", effects: { anxiety: 1, stress: 1 }, log: "Escolheu uma música calma para auxiliar na concentração." }, { text: "Silêncio. Hoje, o som do meu trabalho é a única música que preciso.", effects: { anxiety: 2, depression: 2 }, log: "Preferiu o silêncio, focando-se nos sons do próprio processo criativo." } ]},
    { id: 'anxiety_4', text: "Você precisa de comprar mais material, mas a ideia de ir à loja e interagir com pessoas parece esmagadora hoje.", choices: [ { text: "Compro online para evitar o contacto social.", effects: { anxiety: 5, depression: 5 }, log: "Evitou a interação social optando por compras online." }, { text: "Respiro fundo e vou. É só uma tarefa, consigo fazer isto.", effects: { anxiety: 2 }, log: "Enfrentou o desconforto social para completar a sua tarefa." }, { text: "Adio a compra. O projeto pode esperar.", effects: { anxiety: 3, depression: 10 }, log: "Procrastinou uma tarefa necessária devido à ansiedade social." } ]},
    { id: 'depress_1', text: "Um amigo liga a convidar para sair, mas você está a meio do seu processo criativo.", choices: [ { text: "Agradeço, mas recuso. Prefiro ficar sozinho com a minha arte.", effects: { depression: 15, anxiety: 2 }, log: "Optou por se isolar e focar na arte em vez de socializar." }, { text: "Hesito, mas aceito. Uma pausa e uma conversa podem fazer-me bem.", effects: { depression: 2, anxiety: 10 }, log: "Apesar da hesitação, escolheu a interação social." }, { text: "Invento uma desculpa. Não tenho energia para nada.", effects: { depression: 25, stress: 10 }, log: "Relatou uma profunda falta de energia para atividades." } ]},
    { id: 'positive_3', text: "Você descobre uma 'feliz coincidência', um erro que acabou por tornar a sua obra ainda mais interessante e única.", choices: [ { text: "Abraço o inesperado. A beleza está na imperfeição.", effects: { stress: 1, anxiety: 1 }, log: "Abraçou uma imperfeição como um elemento positivo na sua obra." }, { text: "Fico aliviado por não ter estragado tudo.", effects: { stress: 5, anxiety: 5 }, log: "Sentiu alívio por um erro ter tido um resultado positivo." }, { text: "Fico desconfiado. Foi sorte, não habilidade.", effects: { depression: 8, anxiety: 8 }, log: "Atribuiu um resultado positivo à sorte em vez de à sua própria habilidade." } ]},
    { id: 'stress_2', text: "O tempo parece voar. Você olha para o relógio e percebe que ainda falta muito. Uma onda de pressão percorre o seu corpo.", choices: [ { text: "Sinto o coração a acelerar, uma urgência para terminar.", effects: { stress: 20, anxiety: 15 }, log: "Sentiu o coração acelerar e uma forte pressão devido ao tempo." }, { text: "Respiro fundo e foco-me apenas no próximo passo.", effects: { stress: 1 }, log: "Usou a respiração e o foco no momento presente para lidar com a pressão." }, { text: "Sinto-me exausto só de pensar no que falta.", effects: { depression: 20, stress: 10 }, log: "Sentiu-se exausto e desmotivado ao perceber o volume de trabalho." } ]},
    { id: 'depress_3', text: "Você vê o trabalho de outro artesão online. É incrível. O seu primeiro sentimento é:", choices: [ { text: "Admiração e inspiração. Que bom que existe tanta beleza!", effects: { depression: 1, stress: 1 }, log: "Sentiu-se inspirado pelo trabalho de outros." }, { text: "Comparação. O meu trabalho parece tão amador ao lado disto.", effects: { depression: 20, anxiety: 10 }, log: "Comparou-se negativamente com outros, diminuindo o valor do seu trabalho." }, { text: "Apatia. Não consigo sentir nada, nem bom, nem mau.", effects: { depression: 30 }, log: "Relatou apatia, uma incapacidade de se conectar emocionalmente." } ]},
    { id: 'anxiety_3', text: "Você está quase a terminar. A iminência do fim, do 'e agora?', começa a gerar um ruído de fundo na sua mente.", choices: [ { text: "Sinto um misto de alívio e um pouco de pânico.", effects: { anxiety: 20, stress: 5 }, log: "Relatou sentir pânico com a finalização de um ciclo." }, { text: "Fico entusiasmado e já começo a pensar no próximo projeto.", effects: { anxiety: 3, stress: 3 }, log: "Canalizou a energia do fim de um projeto para o início de um novo." }, { text: "Tento saborear o momento, focando-me nos últimos detalhes.", effects: { anxiety: 1 }, log: "Manteve-se no presente, focando-se em concluir a tarefa atual." } ]},
    { id: 'positive_2', text: "Alguém elogia sinceramente o seu trabalho, mencionando um detalhe que só você pensava ter notado.", choices: [ { text: "Fico genuinamente feliz. Sinto-me visto e compreendido.", effects: { depression: 1 }, log: "Sentiu-se compreendido e validado por um elogio sincero." }, { text: "Fico embaraçado e não sei bem como reagir ao elogio.", effects: { anxiety: 10 }, log: "Relatou sentir-se embaraçado ao receber um elogio." }, { text: "Agradeço, mas por dentro minimizo o elogio. Não foi nada de mais.", effects: { depression: 10 }, log: "Apesar de agradecer, minimizou internamente o valor do seu trabalho." } ]},
    { id: 'anxiety_2', text: "Você tem a ideia de partilhar uma foto do seu trabalho online. O primeiro pensamento é:", choices: [ { text: "Receio. E se ninguém gostar? E se me julgarem?", effects: { anxiety: 25 }, log: "Sentiu receio do julgamento ao considerar partilhar o seu trabalho." }, { text: "Empolgação! Quero partilhar este processo com o mundo.", effects: { anxiety: 1, depression: 1 }, log: "Sentiu-se empolgado com a possibilidade de se conectar com outros." }, { text: "Cansaço. O esforço de publicar parece grande demais.", effects: { depression: 15, anxiety: 5 }, log: "A ideia de partilhar o trabalho pareceu uma tarefa exaustiva." } ]},
    { id: 'stress_3', text: "Uma ferramenta essencial não está onde deveria. Você procura, e a desorganização começa a irritá-lo.", choices: [ { text: "Fico irritado. A desordem externa reflete a minha desordem interna.", effects: { stress: 25 }, log: "Sentiu irritação com a desorganização, vendo-a como um reflexo de si." }, { text: "Paro tudo e organizo o meu espaço de trabalho primeiro.", effects: { stress: 2, anxiety: 3 }, log: "Optou por organizar o seu espaço para recuperar a calma." }, { text: "Desisto de procurar. Tento continuar com outra ferramenta.", effects: { stress: 10, depression: 10 }, log: "Desistiu de encontrar o que precisava, optando por um caminho mais difícil." } ]},
    { id: 'depress_2', text: "Você olha para a sua obra finalizada. O sentimento predominante é:", choices: [ { text: "Orgulho. É um reflexo de mim, com as suas falhas e belezas.", effects: { depression: 1, stress: 2 }, log: "Sentiu orgulho pela sua criação, aceitando as suas imperfeições." }, { text: "Vazio. 'É só isto?'. A satisfação que eu esperava não veio.", effects: { depression: 25 }, log: "Expressou uma sensação de vazio ao concluir a sua obra." }, { text: "Ansiedade. Agora vem a parte difícil: o que os outros vão pensar?", effects: { anxiety: 20, depression: 5 }, log: "A conclusão da obra gerou ansiedade sobre o julgamento." } ]}
];

// --- ESTADO DO JOGO ---
let gameState;

// --- ELEMENTOS DO DOM ---
const allScreens = document.querySelectorAll('.screen');
const storyTextEl = document.getElementById('story-text');
const choicesContainerEl = document.getElementById('choices-container');

function startGame() {
    gameState = {
        stress: 0,
        depression: 0,
        anxiety: 0,
        turn: 1,
        log: [],
        stressStreak: 0,
        depressionStreak: 0,
        anxietyStreak: 0,
    };
    switchScreen('story-screen');
    runTurn();
}

// --- GESTOR DE ECRÃS ---
function switchScreen(screenId) {
    allScreens.forEach(screen => {
        if (screen.id === screenId) {
            screen.classList.add('visible');
        } else {
            screen.classList.remove('visible');
        }
    });
}

// --- O MOTOR LINEAR DO JOGO ---
function runTurn() {
    if (gameState.turn > storySequence.length) {
        showFinalReport();
        return;
    }
    const scenario = storySequence[gameState.turn - 1];
    renderNode(scenario);
}

function renderNode(node) {
    const dialogueWrapperEl = document.getElementById('dialogue-wrapper');
    dialogueWrapperEl.style.opacity = 0;

    setTimeout(() => {
        storyTextEl.textContent = node.text;
        choicesContainerEl.innerHTML = '';

        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.className = 'choice-button';
            button.textContent = choice.text;
            button.onclick = () => selectChoice(choice);
            choicesContainerEl.appendChild(button);
        });

        dialogueWrapperEl.style.opacity = 1;
    }, 500);
}

function selectChoice(choice) {
    const effects = choice.effects;
    if (effects.stress > 2) {
        const bonus = Math.round(effects.stress * gameState.stressStreak * 0.25);
        gameState.stress += effects.stress + bonus;
        gameState.stressStreak++;
        gameState.depressionStreak = 0; gameState.anxietyStreak = 0;
    } else {
        gameState.stress += effects.stress || 0;
        gameState.stressStreak = 0;
    }
    if (effects.depression > 2) {
        const bonus = Math.round(effects.depression * gameState.depressionStreak * 0.25);
        gameState.depression += effects.depression + bonus;
        gameState.depressionStreak++;
        gameState.stressStreak = 0; gameState.anxietyStreak = 0;
    } else {
        gameState.depression += effects.depression || 0;
        gameState.depressionStreak = 0;
    }
    if (effects.anxiety > 2) {
        const bonus = Math.round(effects.anxiety * gameState.anxietyStreak * 0.25);
        gameState.anxiety += effects.anxiety + bonus;
        gameState.anxietyStreak++;
        gameState.stressStreak = 0; gameState.depressionStreak = 0;
    } else {
        gameState.anxiety += effects.anxiety || 0;
        gameState.anxietyStreak = 0;
    }
    if (choice.log) gameState.log.push(choice.log);
    gameState.stress = Math.max(0, Math.min(100, gameState.stress));
    gameState.depression = Math.max(0, Math.min(100, gameState.depression));
    gameState.anxiety = Math.max(0, Math.min(100, gameState.anxiety));
    gameState.turn++;
    runTurn();
}

// --- LÓGICA DO RELATÓRIO FINAL ---
function getScoreCategory(score) {
    if (score <= 20) return "Normal";
    if (score <= 40) return "Baixo";
    if (score <= 60) return "Moderado";
    if (score <= 80) return "Alto";
    return "Urgência";
}

function showFinalReport() {
    switchScreen('loading-screen');
    setTimeout(() => {
        const finalStress = Math.round(gameState.stress);
        const finalDepression = Math.round(gameState.depression);
        const finalAnxiety = Math.round(gameState.anxiety);

        document.getElementById('final-stress').innerHTML = `${finalStress} <span class="category">(${getScoreCategory(finalStress)})</span>`;
        document.getElementById('final-depression').innerHTML = `${finalDepression} <span class="category">(${getScoreCategory(finalDepression)})</span>`;
        document.getElementById('final-anxiety').innerHTML = `${finalAnxiety} <span class="category">(${getScoreCategory(finalAnxiety)})</span>`;
        document.getElementById('narrative-report-text').textContent = gameState.log.join(' ');

        switchScreen('report-screen');
    }, 3000);
}

// Inicia o jogo
startGame();