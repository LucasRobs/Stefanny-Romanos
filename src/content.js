/* =====================================================================
   Toda a copy da página vive aqui. Editar este arquivo é editar a página.

   Crença única (Diretor DR, 3.2), fixada no topo do rascunho:
   Se ela acreditar que cuidar da mente com ferramenta de psicologia,
   junto com a Palavra, é o caminho pra parar de carregar essa dor calada,
   e que isso acontece com um passo de 15 minutos por dia, conduzido por
   uma psicóloga cristã e com outras mulheres do lado, a compra vira
   consequência.

   Regras de voz: sem travessão, sem caixa-alta, sem promessa de resultado
   clínico (Código de Ética do Psicólogo, art. 20), nada de número que não
   tenha print.
   ===================================================================== */

export const LINKS = {
  checkout: 'https://pay.hotmart.com/O85531327F?off=egy7fp8q&checkoutMode=10',
  /* Número de suporte com DDI, ex.: 'https://wa.me/5584999999999'.
     Enquanto estiver vazio, o link de WhatsApp não aparece na página. */
  whatsapp: ''
};

/* B1 a B6: primeira tela */
export const hero = {
  publico: 'Para mulheres cristãs cansadas de fingir que está tudo bem',
  headline: 'Você ora, lê a Palavra e mesmo assim chora sem saber por quê?',
  sub: 'Em 28 dias, com uns 15 minutos por dia, a psicóloga cristã Stefanny Martinez te ensina a cuidar da mente sem largar a Bíblia. Mesmo que você nunca tenha feito terapia.',
  entrega: [
    { n: '28', t: 'passos diários em PDF' },
    { n: '10', t: 'aulas gravadas com a Stefanny' },
    { n: '1', t: 'encontro ao vivo por semana' },
    { n: '', t: 'Comunidade no WhatsApp' },
    { n: '5', t: 'aulas bônus com a Missionária Vandira' }
  ],
  cta: 'Quero começar meus 28 dias',
  micro: 'Acesso na hora no seu e-mail. Pix ou cartão em até 12x. 7 dias de garantia.',
  prova: 'Mais de 500 mulheres já fizeram o desafio.',
  fotoAlt: 'Stefanny Martinez, psicóloga cristã'
};

/* B8: identificação em cenas */
export const cenas = {
  titulo: 'Você se reconhece em alguma dessas?',
  itens: [
    { t: '“Tô bem, graças a Deus.”', d: 'Você fala isso no culto de domingo, na célula, pra sua mãe no telefone. Chega em casa, fecha a porta do banheiro e chora baixinho pra ninguém ouvir.' },
    { t: 'A cabeça não desliga', d: 'Deita às onze. Às duas da manhã ainda tá repassando a conversa da tarde, o que devia ter dito, o que vão pensar.' },
    { t: '“Isso é falta de oração.”', d: 'Uma vez você tentou contar pra alguém da igreja e ouviu isso. Sorriu, agradeceu e nunca mais tocou no assunto.' },
    { t: '“Será que tem algo errado comigo?”', d: 'Você ama a Deus, serve, jejua. E se sente culpada por ainda sentir o que sente, como se fosse ingratidão.' },
    { t: 'Você olha pras suas filhas', d: 'E pensa que não quer que elas aprendam com você a engolir tudo calada.' },
    { t: 'Já tentou de tudo', d: 'Devocional de 40 dias, livro sobre ansiedade, vigília, conselho da pastora. Ajudou um pouco. Mas nada chegou no lugar exato onde dói.' }
  ],
  fecho: 'Se você se viu em pelo menos uma, fica aqui comigo mais um pouco.'
};

/* B9: virada */
export const virada = {
  titulo: 'O problema nunca foi a sua fé',
  paragrafos: [
    'Quem cresceu ouvindo “engole o choro”, “não reclama” e “mulher de Deus não se abala” aprendeu a se calar antes de aprender a se cuidar. Esse jeito de pensar foi aprendido muito antes de você conhecer a Cristo, e se repete no automático há anos.',
    'A oração sustenta você. Só que pensamento aprendido não vai embora com uma decisão no domingo. Ele vai sendo trocado aos poucos, com treino de todo dia e alguém mostrando o caminho.',
    'Repara que a Bíblia já falava disso:'
  ],
  versiculo: 'Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente.',
  ref: 'Romanos 12:2',
  ponte: 'Renovar é verbo de processo. E foi pra esse processo que nasceu o Desafio Romanos 12:2.'
};

/* B19: quem está por trás (cedo, porque a autoridade dela é parte da compra) */
export const quem = {
  titulo: 'Eu escuto essa mesma dor no consultório há mais de dez anos',
  nome: 'Stefanny Martinez',
  papel: 'Psicóloga cristã',
  /* Número do CRP, ex.: 'CRP 17/1234'. Vazio = não aparece. */
  crp: '',
  paragrafos: [
    'Sou psicóloga formada desde 2012. Sou venezuelana, cheguei ao Brasil em 2018 e revalidei meu diploma pela UFRN em 2019.',
    'Quase todas as mulheres que chegam até mim amam a Deus, oram e servem na igreja. E carregam uma dor que ninguém vê, porque aprenderam que não podiam sentir aquilo.',
    'Depois de tantos anos ouvindo essas mulheres, uma coisa ficou clara pra mim: não falta fé, falta ferramenta. Criei o desafio pra você não ter que escolher entre cuidar do coração e honrar a sua fé.'
  ],
  credenciais: [
    'Formada em Psicologia em 2012',
    'Diploma revalidado pela UFRN em 2019',
    'Mais de 10 anos atendendo mulheres de fé'
  ]
};

/* B10: mecanismo, diferenciação e como funciona */
export const mecanismo = {
  titulo: 'Não é mais um devocional. É um treino diário pra mente, com a Bíblia aberta do lado.',
  texto: 'Devocional você lê e fecha. Aqui você faz. Cada dia tem um passo pequeno, pensado por uma psicóloga, que junta o que a psicologia sabe sobre pensamento e emoção com o que a Palavra diz sobre quem você é.',
  diaTitulo: 'Como é um dia do desafio',
  dia: [
    { t: 'Uma reflexão curta', d: 'Um texto de leitura rápida sobre o tema do dia.' },
    { t: 'Uma atividade', d: 'Algo pra fazer hoje, no papel ou no celular. É aqui que a coisa sai da cabeça.' },
    { t: 'Um exemplo prático', d: 'Mostrando como aquilo fica na vida real, pra você não travar sem saber por onde começar.' },
    { t: 'Um versículo', d: 'Pra fechar o dia firmada na Palavra.' }
  ],
  diaDuracao: 'Uns 15 minutos. Dá pra fazer antes da casa acordar ou no intervalo do almoço.',
  diaImgAlt: 'Página do material do Dia 1 do Desafio Romanos 12:2',
  diaImgLegenda: 'O material do Dia 1, do jeito que você recebe.',
  trilhaTitulo: '28 passos, um por dia',
  trilhaDia1: 'Dia 1: Conectando-se com a sua essência',
  trilhaAoVivo: 'encontro ao vivo',
  trilhaNota: 'Perdeu um dia? Retoma de onde parou. Nada fecha.',
  passosTitulo: 'Como funciona',
  passos: [
    { t: 'Você entra', d: 'O acesso chega no seu e-mail assim que o pagamento cai, junto com o link da comunidade.' },
    { t: 'Faz o passo do dia', d: 'Abre o material, faz a atividade, assiste à aula quando der. Uns 15 minutos.' },
    { t: 'Encontra a gente ao vivo', d: 'Uma vez por semana a Stefanny abre a sala no Google Meet pra conversar com o grupo.' }
  ],
  cta: 'Quero dar o primeiro passo'
};

/* B7: demonstração */
export const demo = {
  titulo: 'Olha a plataforma por dentro antes de decidir',
  texto: 'Tudo fica num lugar só, organizado dia a dia. Abre no celular ou no computador.',
  telas: [
    { src: '/img/stefanny-gravacao.webp', alt: 'Aula “A mulher cristã e a psicologia” aberta na plataforma', legenda: 'Uma das aulas da Stefanny, “A mulher cristã e a psicologia”.' },
    { src: '/img/plataforma-screenshot.webp', alt: 'Aula “Rompendo com os padrões do mundo” aberta na plataforma', legenda: '“Rompendo com os padrões do mundo”, a primeira aula da Missionária Vandira.' }
  ],
  /* Prints dos encontros no Meet. Salve em public/img/ e preencha o src,
     ex.: '/img/meet-1.webp'. Só aparecem os que tiverem src. */
  meet: [
    { src: '', alt: 'Encontro ao vivo no Google Meet com as participantes' },
    { src: '', alt: 'Stefanny conduzindo um encontro ao vivo' }
  ],
  meetLegenda: 'Encontros ao vivo das turmas anteriores.',
  cta: 'Quero entrar no desafio'
};

/* B11: produto por dentro */
export const porDentro = {
  titulo: 'O que vem no Desafio Romanos 12:2',
  itens: [
    { tag: '28 dias', t: 'O passo do dia', d: '28 materiais em PDF, um pra cada dia, com reflexão, atividade, exemplo prático e versículo. Feitos pra responder, não só pra ler.' },
    { tag: '10 aulas', t: 'Aulas com a Stefanny', d: 'Gravadas, com jeito de conversa e não de palestra. Você assiste no seu horário, quantas vezes quiser.' },
    { tag: 'Toda semana', t: 'Encontro ao vivo no Google Meet', d: 'Você traz a dúvida do exercício e a Stefanny responde ali, na hora. Câmera e microfone são opcionais. Não pôde ir? A gravação fica na plataforma.' },
    { tag: 'WhatsApp', t: 'Comunidade Mulheres em Renovação', d: 'Um grupo fechado só com quem está fazendo o desafio. Você escreve, pergunta ou só lê. Ninguém de fora, ninguém julgando.' },
    { tag: 'Pra sempre', t: 'Acesso vitalício', d: 'Sem prazo pra terminar. Terminou, pode refazer quando precisar.' }
  ],
  nota: 'Tudo digital. Nada chega pelo correio: o acesso cai no seu e-mail na hora.'
};

/* B12: transformação (ferramenta e apoio, nunca promessa de cura) */
export const transformacao = {
  titulo: 'O que muda na sua semana',
  pares: [
    { antes: 'Um pensamento pesado aparece e você só espera ele passar.', depois: 'Você tem um exercício pra fazer com ele, e começa a entender de onde ele vem.' },
    { antes: 'Você chora escondida e depois ainda se cobra por ter chorado.', depois: 'Você aprende a olhar pro que sente sem se tratar como ingrata.' },
    { antes: '“Tô bem” pra todo mundo, o tempo todo.', depois: 'Um lugar seguro pra falar, com mulheres que vivem a mesma coisa.' },
    { antes: 'Oração de um lado, cuidado emocional do outro, como se fossem rivais.', depois: 'Psicologia e Palavra no mesmo caderno, todo dia.' }
  ],
  nota: 'Cada mulher caminha no seu ritmo. O que a gente garante é o caminho e a companhia.'
};

/* B13: para quem é e para quem não é */
export const publico = {
  titulo: 'É pra você se...',
  itens: [
    'Você ora, serve e lê a Palavra, e ainda sente que alguma coisa tá fora do lugar por dentro.',
    'Você vive pros outros e não lembra a última vez que alguém perguntou como você tá de verdade.',
    'Você nunca fez terapia, ou tem receio de que a psicologia vá contra a sua fé.',
    'Você quer cuidar do coração sem deixar de ser quem você é em Cristo.'
  ],
  naoTitulo: 'Não é pra você se...',
  nao: [
    'Você espera uma solução instantânea, sem nenhum passo diário.',
    'Você acha que psicologia e fé não podem andar juntas.',
    'Você está em crise e precisa de atendimento individual agora.'
  ]
};

/* B14: bônus */
export const bonus = {
  titulo: 'E ainda vem junto: 5 aulas com a Missionária Vandira Cardoso',
  texto: 'Mentora de mulheres, conferencista e expositora do Evangelho. A Missionária Vandira traz o ensino bíblico que sustenta o que você trabalha nos 28 dias.',
  objecao: 'Se em algum momento bater a dúvida “será que isso é psicologia demais?”, essas aulas respondem.',
  aulas: [
    'Rompendo com os padrões do mundo',
    'Mente renovada, fé inabalável',
    'Autoconsciência',
    'Vencendo a ansiedade pela renovação da mente',
    'Passos para renovar a sua mente'
  ],
  /* Valor avulso que você cobraria por essas aulas, ex.: 'R$ 97'. Vazio = não aparece. */
  valor: '',
  nota: 'Liberadas na plataforma junto com o desafio.',
  fotoAlt: 'Missionária Vandira Cardoso',
  cta: 'Quero as aulas da Vandira também'
};

/* B15: prova social (relatos reais, texto sem alteração de sentido) */
export const prova = {
  titulo: '“Aprendi que minhas fraquezas e minhas falhas fazem parte da nossa humanidade.”',
  titulo2: 'Antes eu achava que isso não podia ser aceito por Deus.',
  tituloAutor: 'Participante do desafio',
  numero: 'Mais de 500 mulheres já viveram esses 28 dias. Algumas contaram como foi:',
  depoimentos: [
    { texto: 'Comecei a entender o porquê de tanta dificuldade que eu tinha de me amar. Cresci ouvindo que eu não era capaz e levei isso pra vida inteira sem perceber. Hoje eu entendo de onde vinha a minha dificuldade de dizer não.', autora: 'G.' },
    { texto: 'Passei por mudanças muito difíceis e cheguei aqui sem entender nada, só confiando que Deus tinha algo melhor. Com esse processo eu aprendi a me amar. Hoje me sinto uma mulher realizada.', autora: 'J.' },
    { texto: 'Hoje eu estou feliz de verdade. A minha autoestima voltou e eu sou grata a Deus por ter colocado pessoas assim no meu caminho, bem na hora em que eu mais precisava.', autora: 'M.' },
    { texto: 'Agradeço a Deus pela vida da Stefanny. Foi canal de bênção pra tudo o que vem mudando na minha vida, e são ensinamentos que eu vou levar pra sempre.', autora: 'K.' }
  ],
  papel: 'participante do desafio',
  legenda: 'Relatos enviados por participantes, publicados com autorização e com a identificação preservada.',
  cta: 'Quero viver isso também'
};

/* B16 e B17: oferta e garantia */
export const oferta = {
  titulo: 'Quanto vale cuidar do coração sem largar a fé?',
  stackTitulo: 'Você recebe',
  /* valor: preço avulso de cada item, ex.: 'R$ 97'. Vazio = não aparece. */
  stack: [
    { t: 'O passo do dia: 28 materiais em PDF', valor: '' },
    { t: '10 aulas gravadas com a Stefanny', valor: '' },
    { t: 'Encontro ao vivo toda semana no Google Meet', valor: '' },
    { t: 'Comunidade Mulheres em Renovação no WhatsApp', valor: '' },
    { t: 'Bônus: 5 aulas com a Missionária Vandira Cardoso', valor: '' },
    { t: 'Acesso vitalício, sem mensalidade', valor: '' }
  ],
  somaRotulo: 'Somando tudo',
  soma: 'R$ 297',
  hojeRotulo: 'Hoje, pra entrar',
  parcelas: '12x de R$ 16,58',
  avista: 'ou R$ 147 à vista no Pix ou no cartão',
  porDia: 'Dá R$ 5,25 por dia de jornada. Menos que um café na padaria.',
  cta: 'Quero meu acesso por R$ 147',
  micro: 'Pagamento único, sem mensalidade. O acesso chega no seu e-mail assim que o pagamento cai.',
  selos: ['Pagamento seguro pela Hotmart', 'Acesso imediato', '7 dias de garantia'],
  zap: 'Ficou alguma dúvida? Fala com a gente no WhatsApp'
};

export const garantia = {
  dias: '7',
  titulo: '7 dias pra você testar com calma',
  texto: 'Entra, faz os primeiros passos, assiste às aulas, vai ao primeiro encontro ao vivo. Se em 7 dias você sentir que não é pra você, é só pedir que eu devolvo tudo, sem você precisar explicar nada. Faço assim porque sei que você já gastou tempo e esperança com coisa que não chegou onde dói, e essa decisão precisa ser tomada com o coração tranquilo.',
  como: 'O pedido é feito direto na Hotmart, pela página da sua compra.',
  assinatura: 'Stefanny Martinez'
};

/* B18: “mas e se” e FAQ */
export const faq = {
  maseTitulo: 'Talvez você esteja pensando...',
  mase: [
    { q: '“E se eu não der conta de fazer todo dia?”', a: 'Perdeu um dia, retoma de onde parou. Nada fecha e o acesso é seu pra sempre.' },
    { q: '“E se eu ficar com vergonha no grupo?”', a: 'Você pode só ler. Ninguém é chamada e ninguém precisa abrir câmera.' },
    { q: '“E se for psicologia demais pra mim?”', a: 'Todo passo termina na Palavra. E as aulas da Missionária Vandira estão aí justamente pra isso.' }
  ],
  titulo: 'O que me perguntam antes de entrar',
  itens: [
    { q: 'Como eu recebo o acesso?', a: 'Assim que o pagamento é confirmado, chega um e-mail da Hotmart com o login da plataforma e o link da comunidade. No Pix isso leva poucos minutos.' },
    { q: 'Vem alguma coisa pelo correio?', a: 'Não. Tudo é digital: as aulas, os materiais em PDF, a comunidade e os encontros ao vivo. Você acessa pelo celular ou pelo computador.' },
    { q: 'É mensalidade?', a: 'Não. Você paga uma vez só, no Pix ou no cartão em até 12x, e o acesso é seu pra sempre.' },
    { q: 'Quanto tempo por dia eu preciso?', a: 'Uns 15 minutos. Dá pra encaixar antes da casa acordar, no ônibus ou no intervalo do almoço.' },
    { q: 'Nunca fiz terapia. Vou conseguir acompanhar?', a: 'Vai. A linguagem é simples e cada atividade vem com um exemplo prático mostrando como fazer. Não precisa saber nada de psicologia.' },
    { q: 'Já fiz devocional e li livro sobre ansiedade. O que tem de diferente aqui?', a: 'Livro e devocional você lê sozinha. Aqui tem atividade pra fazer todo dia, pensada por uma psicóloga cristã, encontro ao vivo toda semana e um grupo de mulheres no mesmo processo.' },
    { q: 'Sou nova na fé. Consigo acompanhar?', a: 'Consegue. Os versículos vêm no contexto e nada pressupõe anos de igreja. O que se pede é vontade de olhar pra dentro.' },
    { q: 'Como funcionam os encontros ao vivo? E se eu não puder ir?', a: 'São uma vez por semana, no Google Meet, com data e link avisados na comunidade. Câmera e microfone são opcionais. Se não der pra ir, a gravação fica na plataforma.' },
    { q: 'O desafio substitui terapia?', a: 'Não. É uma jornada de autocuidado e fé, e pode andar junto com a terapia. Se você já faz acompanhamento, continua.' },
    { q: 'É seguro comprar?', a: 'A compra é feita pela Hotmart, uma das maiores plataformas de cursos do Brasil, e os seus dados de pagamento ficam com ela. E você ainda tem 7 dias de garantia.' }
  ]
};

/* B20: fechamento */
export const fechamento = {
  titulo: 'Se você chegou até aqui, alguma parte de você já sabe.',
  paragrafos: [
    'Você não precisa continuar carregando isso calada. Não precisa ter vergonha do que sente, nem ter todas as respostas hoje.',
    'Daqui a 28 dias você pode estar com 28 passos dados, uma pasta de atividades feitas com a sua letra e um grupo de mulheres que sabem o seu nome.',
    'Só falta o primeiro.'
  ],
  cta: 'Quero dar meu primeiro passo hoje',
  assinatura: 'Stefanny Martinez'
};

/* Barra fixa que aparece depois da primeira tela */
export const barra = {
  marca: 'Desafio Romanos 12:2',
  preco: '12x de R$ 16,58',
  cta: 'Quero entrar'
};

/* B21: rodapé legal (Decreto 7.962/2013). Campos vazios não aparecem. */
export const rodape = {
  marca: 'Desafio Romanos 12:2',
  autor: 'Stefanny Martinez, psicóloga',
  empresa: {
    razaoSocial: '',
    cnpj: '',
    endereco: '',
    email: ''
  },
  /* Links das páginas legais. Vazio = o link não aparece. */
  links: [
    { t: 'Política de Privacidade', href: '' },
    { t: 'Termos de Uso', href: '' },
    { t: 'Política de Reembolso', href: '' }
  ],
  avisos: [
    'Produto digital. Nada é enviado pelo correio.',
    'O Desafio Romanos 12:2 é uma jornada de autocuidado emocional e fé e não substitui acompanhamento psicológico ou médico individual. Cada pessoa vive o processo no seu ritmo.',
    'Se você está passando por um sofrimento muito intenso, procure um profissional de saúde ou ligue 188 (CVV), de graça, a qualquer hora.',
    'Este site não é afiliado ao Facebook, ao Instagram nem à Meta.'
  ],
  copy: '© 2026 Desafio Romanos 12:2. Todos os direitos reservados.'
};
