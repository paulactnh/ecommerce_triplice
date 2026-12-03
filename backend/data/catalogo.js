// Catálogo personalizado da Tríplice da Meia-Noite.
const catalogo = [
    {
        "referencia": "cristal-quartzo-lunar",
        "categoria": "Cristais",
        "nome": "Quartzo Cristalino – Luz Lunar",
        "descricao": "Cristal natural de quartzo, com transparência e formas únicas. Na tradição esotérica, o quartzo é associado à clareza, à amplificação de intenções e à conexão com a própria essência.",
        "preco": "38.90",
        "imagem": "https://i.pinimg.com/1200x/f3/6f/9d/f36f9dc203519a4026192710a8057951.jpg",
        "modoDeUso": "Coloque sobre o altar ou em seu espaço de meditação. Segure o cristal por alguns instantes, respire com calma e mentalize a intenção que deseja cultivar.",
        "quantidadeInicial": 8
    },
    {
        "referencia": "cristal-ametista",
        "categoria": "Cristais",
        "nome": "Ametista – Guardiã da Serenidade",
        "descricao": "Ponta de ametista em tons violetas, valorizada em práticas espirituais por sua associação simbólica com tranquilidade, intuição e proteção energética.",
        "preco": "54.90",
        "imagem": "https://i.pinimg.com/736x/fb/54/54/fb5454cc14dd46acc71d8c47e39c423f.jpg",
        "modoDeUso": "Disponha em seu altar, próximo ao local de descanso ou durante momentos de meditação. Ao utilizá-la, reserve alguns instantes para desacelerar e voltar a atenção para si.",
        "quantidadeInicial": 5
    },
    {
        "referencia": "livro-herbario-noturno",
        "categoria": "Livros",
        "nome": "Herbário das Bruxas – Livro de Saberes Botânicos",
        "descricao": "Um livro de inspiração botânica para reunir conhecimentos sobre plantas, folhas, aromas e suas simbologias nas tradições naturais. Ideal para quem cultiva uma conexão consciente com a natureza.",
        "preco": "62.00",
        "imagem": "https://i.pinimg.com/736x/ff/12/95/ff1295747dce9751e3ebae3d0822bece.jpg",
        "modoDeUso": "Use-o como companheiro de estudo: registre o nome das ervas, suas características, histórias e correspondências simbólicas. Acrescente desenhos e observações em suas próprias páginas.",
        "quantidadeInicial": 12
    },
    {
        "referencia": "livro-diario-lunar",
        "categoria": "Livros",
        "nome": "Diário das Fases da Lua",
        "descricao": "Caderno para acompanhar os ciclos lunares, registrar pensamentos e observar os próprios movimentos internos. Um convite ao autoconhecimento e à criação de pequenos rituais cotidianos.",
        "preco": "45.00",
        "imagem": "https://i.pinimg.com/1200x/ee/ec/14/eeec14fda0aadb7df14c1abdc39442f0.jpg",
        "modoDeUso": "Anote a fase da lua, seus sentimentos, sonhos e intenções. Ao final de cada ciclo, releia os registros e perceba os temas que se repetem em sua jornada.",
        "quantidadeInicial": 10
    },
    {
        "referencia": "utensilio-calice-prata",
        "categoria": "Utensílios",
        "nome": "Cálice Ritual de Prata",
        "descricao": "Cálice de prata com acabamento luminoso, inspirado nos utensílios tradicionais de altar. Uma peça marcante para compor espaços de devoção, celebração e contemplação.",
        "preco": "79.90",
        "imagem": "https://i.pinimg.com/736x/7c/95/3c/7c953cb5299197721630fb094f2836ec.jpg",
        "modoDeUso": "Reserve para o altar e para momentos simbólicos de celebração. Antes de utilizá-lo, estabeleça sua intenção; após o uso, seque bem e guarde em local protegido.",
        "quantidadeInicial": 4
    },
    {
        "referencia": "utensilio-pilao-pedra",
        "categoria": "Utensílios",
        "nome": "Pilão de Pedra – Preparos de Ervas",
        "descricao": "Pilão de pedra para triturar ervas secas, sementes e ingredientes de pequenos preparos. Um utensílio essencial para quem aprecia rituais ligados aos aromas e aos elementos naturais.",
        "preco": "68.50",
        "imagem": "https://i.pinimg.com/736x/e7/79/e2/e779e2f46819b5df3479f9d692072006.jpg",
        "modoDeUso": "Utilize para macerar pequenas quantidades de ingredientes secos, com movimentos firmes e cuidadosos. Limpe e seque completamente antes de guardar.",
        "quantidadeInicial": 6
    },
    {
        "referencia": "ingrediente-alecrim",
        "categoria": "Ingredientes",
        "nome": "Alecrim – Erva de Proteção e Renovação",
        "descricao": "Alecrim seco, erva aromática tradicionalmente associada à proteção, à clareza e à renovação. Seu aroma herbal traz personalidade a sachês, composições naturais e preparos culinários.",
        "preco": "12.90",
        "imagem": "https://i.pinimg.com/736x/fe/8a/b9/fe8ab9a99bf63e9b7b4d89e6e40a92de.jpg",
        "modoDeUso": "Coloque uma pequena porção em sachês, potes decorativos ou composições para o altar. Para uso culinário, utilize apenas produto próprio para essa finalidade e siga as orientações da embalagem.",
        "quantidadeInicial": 20
    },
    {
        "referencia": "ingrediente-lavanda",
        "categoria": "Ingredientes",
        "nome": "Lavanda – Flores do Acolhimento",
        "descricao": "Flores secas de lavanda com perfume delicado, tradicionalmente relacionadas à serenidade, ao descanso e à harmonia. Perfeitas para sachês aromáticos e composições botânicas.",
        "preco": "18.90",
        "imagem": "https://i.pinimg.com/736x/f6/90/da/f690da8c4815620bf7500bf50b1167b2.jpg",
        "modoDeUso": "Coloque as flores em pequenos sachês ou recipientes decorativos para perfumar suavemente o ambiente. Mantenha longe de umidade e não ingira sem indicação específica para consumo.",
        "quantidadeInicial": 16
    },
    {
        "referencia": "tarot-arcanos-botanicos",
        "categoria": "Tarot",
        "nome": "Tarot Botânico – Oráculo das Raízes",
        "descricao": "Baralho de tarot com ilustrações inspiradas no universo das plantas e nos ciclos da natureza. Uma ferramenta simbólica para contemplação, reflexão e exploração de perguntas pessoais.",
        "preco": "89.90",
        "imagem": "https://i.pinimg.com/736x/ce/7c/43/ce7c4386c758cb02bc0eb6cecdabda6a.jpg",
        "modoDeUso": "Embaralhe pensando no tema que deseja explorar. Retire uma ou mais cartas e observe as imagens, palavras e associações que despertam em você; utilize a leitura como exercício de reflexão.",
        "quantidadeInicial": 7
    },
    {
        "referencia": "tarot-bolsa-veludo",
        "categoria": "Tarot",
        "nome": "Bolsa de Veludo – Guardiã do Tarot",
        "descricao": "Bolsa de veludo para guardar seu baralho com delicadeza e preservar suas cartas entre uma leitura e outra. Um acessório elegante para acompanhar seus momentos de conexão e estudo.",
        "preco": "24.90",
        "imagem": "https://i.pinimg.com/736x/f2/f0/e5/f2f0e55c5a13d554ab97be33d556b186.jpg",
        "modoDeUso": "Após a leitura, organize as cartas e guarde o baralho dentro da bolsa. Mantenha o tecido seco e evite atrito com objetos pontiagudos.",
        "quantidadeInicial": 14
    },
    {
        "referencia": "decoracao-castical-lua",
        "categoria": "Decoração",
        "nome": "Castiçal Lua Crescente – Luz do Altar",
        "descricao": "Castiçal inspirado na lua crescente, símbolo de renovação, expansão e novos começos. Uma peça especial para iluminar o altar e compor ambientes de atmosfera mística.",
        "preco": "49.90",
        "imagem": "https://i.pinimg.com/736x/f9/e9/dc/f9e9dc16332f10126bbc3a1cdf721114.jpg",
        "modoDeUso": "Posicione sobre uma superfície firme e resistente ao calor. Acenda a vela durante seu momento de intenção ou contemplação, mantendo-a sempre sob supervisão e longe de materiais inflamáveis.",
        "quantidadeInicial": 6
    },
    {
        "referencia": "decoracao-tapete-altar",
        "categoria": "Decoração",
        "nome": "Manto do Altar – Estampa da Lua Tripla",
        "descricao": "Tecido decorativo com simbologia lunar para transformar uma mesa ou pequeno espaço em um altar pessoal. A estampa celestial acrescenta um toque ritualístico à decoração.",
        "preco": "39.90",
        "imagem": "https://i.pinimg.com/1200x/f7/7a/84/f77a84afe8128071e3f2afda60e00743.jpg",
        "modoDeUso": "Estenda sobre uma superfície limpa antes de organizar seus cristais, cartas e objetos simbólicos. Após o uso, dobre com cuidado e lave conforme as instruções do tecido.",
        "quantidadeInicial": 9
    },
    {
        "referencia": "incenso-sandalwood",
        "categoria": "Incensos",
        "nome": "Incenso de Sândalo – Harmonia e Contemplação",
        "descricao": "Varetas aromáticas de sândalo, com fragrância amadeirada e envolvente. Tradicionalmente utilizado em práticas de meditação, recolhimento e criação de uma atmosfera tranquila.",
        "preco": "16.00",
        "imagem": "https://i.pinimg.com/736x/88/8a/69/888a6913cb7bedc327aa7eb4b5951d78.jpg",
        "modoDeUso": "Acenda a ponta da vareta, aguarde a chama se formar e apague-a suavemente. Apoie em um incensário adequado, em local ventilado, longe de tecidos e nunca deixe queimando sem supervisão.",
        "quantidadeInicial": 25
    },
    {
        "referencia": "incenso-mirra",
        "categoria": "Incensos",
        "nome": "Mirra em Lágrimas – Resina Ancestral",
        "descricao": "Pequenas lágrimas de resina de mirra, em tons avermelhados, com aroma quente, balsâmico e levemente amargo. Presente desde a Antiguidade em perfumarias, cerimônias e momentos de meditação.",
        "preco": "24.90",
        "imagem": "https://i.pinimg.com/1200x/c8/41/d5/c841d5da55eb3667b08486efcc43da8d.jpg",
        "modoDeUso": "Coloque uma pequena porção sobre carvão próprio para resinas, dentro de um queimador resistente ao calor. Mantenha o ambiente ventilado, afaste materiais inflamáveis e nunca deixe a brasa sem supervisão.",
        "quantidadeInicial": 12
    },
    {
        "referencia": "acessorio-pedras-runicas",
        "categoria": "Acessórios",
        "nome": "Runas do Futhark – Oráculo de Pedra",
        "descricao": "Conjunto de pedras rúnicas inspirado no alfabeto Futhark, sistema de símbolos associado às antigas tradições nórdicas. Ideal para estudos simbólicos, práticas oraculares e autoconhecimento.",
        "preco": "57.90",
        "imagem": "https://i.pinimg.com/736x/24/21/24/242124c339fc0d67156ca2bbc6d5ea64.jpg",
        "modoDeUso": "Escolha um momento tranquilo, formule uma pergunta para reflexão e retire as runas de forma intuitiva. Consulte o significado dos símbolos e registre suas interpretações pessoais.",
        "quantidadeInicial": 5
    },
    {
        "referencia": "acessorio-colher-latao",
        "categoria": "Utensílios",
        "nome": "Colher Ritual de Latão",
        "descricao": "Pequena colher de latão para dosar ervas, resinas e ingredientes secos. Seu acabamento dourado acrescenta um detalhe artesanal aos utensílios do altar.",
        "preco": "19.90",
        "imagem": "https://i.pinimg.com/736x/0a/e1/0f/0ae10f7aee40678557942a51fddebea2.jpg",
        "modoDeUso": "Utilize para medir ou servir pequenas porções de ingredientes secos. Após o uso, lave à mão quando necessário e seque completamente para preservar o acabamento.",
        "quantidadeInicial": 11
    },
    {
        "referencia": "cristal-quartzo-transparente",
        "categoria": "Cristais",
        "nome": "Ponta de Quartzo Transparente – Clareza",
        "descricao": "Ponta de quartzo transparente com brilho natural e inclusões próprias de cada mineral. Nas tradições dos cristais, é associada à clareza mental, à intenção e à amplificação simbólica de propósitos.",
        "preco": "32.90",
        "imagem": "https://i.pinimg.com/736x/1b/b1/fa/1bb1fa5d450a0fae15a4ebca4655a9d8.jpg",
        "modoDeUso": "Coloque em seu espaço de meditação ou sobre o altar. Segure por alguns instantes enquanto organiza seus pensamentos e define uma intenção pessoal.",
        "quantidadeInicial": 8
    },
    {
        "referencia": "cristal-selenita",
        "categoria": "Cristais",
        "nome": "Bastão de Selenita – Luz e Serenidade",
        "descricao": "Bastão de selenita de aparência clara e delicada. Em práticas esotéricas, a pedra é tradicionalmente relacionada à purificação simbólica, à serenidade e à introspecção.",
        "preco": "29.90",
        "imagem": "https://i.pinimg.com/736x/43/96/11/4396116074003fc91478663714893c01.jpg",
        "modoDeUso": "Disponha próximo aos objetos do altar ou segure durante uma pausa meditativa. A selenita é delicada e sensível à água: mantenha-a sempre seca e limpe apenas com pano macio.",
        "quantidadeInicial": 7
    },
    {
        "referencia": "cristal-agata",
        "categoria": "Cristais",
        "nome": "Ágata Natural Polida – Equilíbrio",
        "descricao": "Ágata polida com desenhos e faixas naturais que tornam cada peça única. Tradicionalmente associada ao equilíbrio, à estabilidade e à conexão com a terra.",
        "preco": "21.50",
        "imagem": "https://i.pinimg.com/1200x/14/a6/3a/14a63a2fd484562d4fac5665c39ed770.jpg",
        "modoDeUso": "Use como peça de contemplação, decoração ou composição de altar. Observe os desenhos naturais da pedra enquanto dedica alguns instantes à respiração e ao centramento.",
        "quantidadeInicial": 10
    },
    {
        "referencia": "cristal-olho-tigre",
        "categoria": "Cristais",
        "nome": "Olho de Tigre – Pedra da Coragem",
        "descricao": "Pedra olho de tigre com reflexos dourados e castanhos. No simbolismo dos cristais, é frequentemente relacionada à coragem, à confiança e à firmeza para tomar decisões.",
        "preco": "15.90",
        "imagem": "https://i.pinimg.com/1200x/2b/15/ba/2b15ba8676bc4e36d7e975ed12f7be6c.jpg",
        "modoDeUso": "Carregue na bolsa ou coloque sobre a mesa durante momentos de planejamento. Ao tocá-la, lembre-se de agir com presença, coragem e responsabilidade.",
        "quantidadeInicial": 12
    },
    {
        "referencia": "livro-grimorio-anotacoes",
        "categoria": "Livros",
        "nome": "Grimório da Meia-Noite – Livro de Intenções",
        "descricao": "Caderno de aparência antiga para reunir pensamentos, estudos, correspondências simbólicas, registros de sonhos e práticas pessoais. Um espaço íntimo para guardar sua trajetória espiritual.",
        "preco": "52.00",
        "imagem": "https://i.pinimg.com/1200x/b9/d8/17/b9d81700df16da930387cd50e7603a37.jpg",
        "modoDeUso": "Dedique as primeiras páginas à sua intenção ao iniciar o grimório. Depois, organize anotações de estudos, fases lunares, receitas simbólicas e reflexões, registrando datas e fontes consultadas.",
        "quantidadeInicial": 9
    },
    {
        "referencia": "livro-guia-ervas",
        "categoria": "Livros",
        "nome": "Compêndio das Ervas – Guia Botânico e Espiritual",
        "descricao": "Livro de consulta para explorar o universo das ervas aromáticas, seus usos tradicionais, características botânicas e significados culturais. Indicado para estudos e aprofundamento.",
        "preco": "58.90",
        "imagem": "https://i.pinimg.com/736x/15/e2/e0/15e2e0ff6d7537edd8d2077d67448b71.jpg",
        "modoDeUso": "Consulte as informações antes de selecionar uma planta para qualquer preparo. Compare nomes populares e científicos e respeite as orientações de segurança, pois nem toda erva é própria para ingestão ou uso tópico.",
        "quantidadeInicial": 6
    },
    {
        "referencia": "utensilio-porta-incenso",
        "categoria": "Utensílios",
        "nome": "Porta-Incenso de Cerâmica – Altar Aromático",
        "descricao": "Suporte de cerâmica para varetas de incenso, pensado para reunir funcionalidade e beleza no altar. Uma peça que acompanha momentos de contemplação e rituais cotidianos.",
        "preco": "27.90",
        "imagem": "https://i.pinimg.com/736x/e7/ed/15/e7ed1533ee4c48cc8bc3eca7f51c0ffc.jpg",
        "modoDeUso": "Apoie sobre superfície estável e resistente ao calor, encaixe a vareta no orifício e verifique se as cinzas ficam contidas no suporte. Utilize em ambiente ventilado e mantenha sob supervisão.",
        "quantidadeInicial": 10
    },
    {
        "referencia": "utensilio-tigela-madeira",
        "categoria": "Utensílios",
        "nome": "Tigela de Madeira – Recipiente Natural",
        "descricao": "Tigela de madeira com aparência artesanal para organizar pequenas porções de ervas, pedras e objetos simbólicos. A madeira traz ao altar uma presença acolhedora e ligada à natureza.",
        "preco": "31.90",
        "imagem": "https://i.pinimg.com/736x/4e/17/9b/4e179b4a0c917f60a167c89f8fe1906f.jpg",
        "modoDeUso": "Utilize para acomodar ingredientes secos ou pequenos objetos do seu ritual. Evite deixar de molho ou expor à umidade por longos períodos; limpe e seque com cuidado.",
        "quantidadeInicial": 8
    },
    {
        "referencia": "utensilio-colher-madeira",
        "categoria": "Utensílios",
        "nome": "Colher de Madeira – Preparos Naturais",
        "descricao": "Colher de madeira para manipular ervas, sementes e ingredientes secos. Um utensílio simples e natural para acompanhar preparos e composições artesanais.",
        "preco": "14.90",
        "imagem": "https://i.pinimg.com/236x/3f/fb/29/3ffb296e349d47295f8d0b2bc51928bb.jpg",
        "modoDeUso": "Use para misturar ou servir ingredientes secos, mantendo uma colher dedicada a cada preparo. Lave à mão quando necessário e seque completamente antes de guardar.",
        "quantidadeInicial": 15
    },
    {
        "referencia": "ingrediente-sal-grosso",
        "categoria": "Ingredientes",
        "nome": "Sal Grosso – Tradição de Purificação",
        "descricao": "Sal grosso, ingrediente presente em diferentes tradições populares e práticas simbólicas de limpeza e renovação. Um elemento clássico para composições ritualísticas e decorativas.",
        "preco": "9.90",
        "imagem": "https://i.pinimg.com/736x/30/ba/5c/30ba5c9546a706b52cf3977310efc52b.jpg",
        "modoDeUso": "Utilize em pequenos recipientes decorativos ou em composições simbólicas para o ambiente. Não aplique diretamente sobre plantas, superfícies delicadas ou pele; mantenha seco e fora do alcance de crianças e animais.",
        "quantidadeInicial": 25
    },
    {
        "referencia": "ingrediente-canela",
        "categoria": "Ingredientes",
        "nome": "Canela em Pau – Aroma de Prosperidade",
        "descricao": "Canela em pau de aroma quente e marcante, tradicionalmente associada à prosperidade, ao movimento e à vitalidade. Ideal para sachês, decoração e preparos culinários quando própria para consumo.",
        "preco": "13.50",
        "imagem": "https://i.pinimg.com/736x/cd/0a/30/cd0a301db766ee2dd06badec7693585d.jpg",
        "modoDeUso": "Acrescente a sachês aromáticos ou use em composições decorativas. Para preparos culinários, utilize produto alimentício e siga as orientações de consumo da embalagem.",
        "quantidadeInicial": 18
    },
    {
        "referencia": "ingrediente-petalas-rosa",
        "categoria": "Ingredientes",
        "nome": "Pétalas de Rosa – Símbolo de Amor e Beleza",
        "descricao": "Pétalas de rosa secas em tons naturais, tradicionalmente ligadas ao amor, à beleza, à delicadeza e ao amor-próprio. Um toque floral para sachês e composições botânicas.",
        "preco": "17.90",
        "imagem": "https://i.pinimg.com/736x/63/cc/c9/63ccc9435eecc91355c66ed6d4dd4af1.jpg",
        "modoDeUso": "Distribua em sachês, potes decorativos ou arranjos para o altar. Para uso na pele, banho ou ingestão, utilize somente pétalas vendidas especificamente para essa finalidade.",
        "quantidadeInicial": 12
    },
    {
        "referencia": "tarot-baralho-classico",
        "categoria": "Tarot",
        "nome": "Tarot Clássico – Caminho dos Arcanos",
        "descricao": "Baralho inspirado na tradição Rider-Waite-Smith, com imagens simbólicas que atravessam temas humanos, escolhas e ciclos da vida. Indicado para estudo, contemplação e leituras reflexivas.",
        "preco": "74.90",
        "imagem": "https://i.pinimg.com/736x/42/ca/33/42ca33dd39d7fd0286689244d20e86fa.jpg",
        "modoDeUso": "Embaralhe concentrando-se em uma pergunta aberta. Disponha as cartas em uma tiragem de sua preferência e interprete os símbolos como estímulo ao autoconhecimento, não como destino inevitável.",
        "quantidadeInicial": 8
    },
    {
        "referencia": "decoracao-vela-lunar",
        "categoria": "Decoração",
        "nome": "Vela em Forma de Lua – Luz para Intenções",
        "descricao": "Vela decorativa em formato de lua crescente, inspirada nos ciclos lunares e no simbolismo dos novos começos. Um detalhe especial para compor o altar e criar uma atmosfera acolhedora.",
        "preco": "26.90",
        "imagem": "https://i.pinimg.com/736x/38/2e/0b/382e0b10f31b9b803f7679bac33af121.jpg",
        "modoDeUso": "Coloque sobre um suporte estável e resistente ao calor. Antes de acender, escolha uma intenção pessoal; mantenha longe de materiais inflamáveis, crianças e animais e nunca deixe a chama sem supervisão.",
        "quantidadeInicial": 10
    },
    {
        "referencia": "incenso-lavanda",
        "categoria": "Incensos",
        "nome": "Incenso de Lavanda – Serenidade e Acolhimento",
        "descricao": "Varetas aromáticas de lavanda com perfume floral e suave. Tradicionalmente associadas à tranquilidade, ao descanso e à harmonia dos ambientes.",
        "preco": "15.90",
        "imagem": "https://i.pinimg.com/736x/a8/f2/01/a8f2012716e49f6399d446d8cd10c40d.jpg",
        "modoDeUso": "Acenda a ponta da vareta, apague a chama e coloque em incensário adequado. Utilize em local ventilado, longe de materiais inflamáveis e sempre sob supervisão.",
        "quantidadeInicial": 20
    },
    {
        "referencia": "incenso-salvia",
        "categoria": "Incensos",
        "nome": "Sálvia Branca – Feixe para Defumação",
        "descricao": "Feixe de sálvia branca seca, tradicionalmente utilizado em algumas práticas de defumação e limpeza simbólica de espaços. Um elemento de inspiração ancestral para rituais conscientes.",
        "preco": "16.90",
        "imagem": "https://i.pinimg.com/736x/9d/66/83/9d6683e8ff5f4fceb4d8d508745eaf8d.jpg",
        "modoDeUso": "Acenda brevemente uma extremidade e apague a chama, permitindo apenas a brasa e a fumaça. Use em recipiente resistente ao calor, com boa ventilação e supervisão constante; respeite tradições culturais de origem.",
        "quantidadeInicial": 18
    },
    {
        "referencia": "acessorio-pendulo-quartzo",
        "categoria": "Acessórios",
        "nome": "Pêndulo de Quartzo Rosa – Instrumento de Radiestesia",
        "descricao": "Pêndulo de quartzo rosa com corrente e miçangas, tradicionalmente utilizado em práticas de radiestesia e exercícios de concentração. Um instrumento simbólico para explorar perguntas e percepções pessoais.",
        "preco": "36.90",
        "imagem": "https://i.pinimg.com/736x/6b/f7/15/6bf715553c0882302a118788132fdf2a.jpg",
        "modoDeUso": "Segure a corrente com a mão firme e mantenha o braço relaxado. Antes de iniciar, respire e estabeleça um momento de concentração; registre os movimentos observados sem tratá-los como substitutos de decisões informadas.",
        "quantidadeInicial": 7
    },
    {
        "referencia": "acessorio-bolsa-cristais",
        "categoria": "Acessórios",
        "nome": "Bolsa de Veludo – Guardiã dos Cristais",
        "descricao": "Saquinho de veludo com fechamento por cordão para guardar cristais, pedras polidas e pequenos amuletos. Um acessório prático para proteger suas peças e levá-las consigo.",
        "preco": "12.90",
        "imagem": "https://i.pinimg.com/736x/b9/c6/ef/b9c6efc3366fdb5c39f01d68ce723ad7.jpg",
        "modoDeUso": "Guarde apenas pedras limpas e secas, separando minerais que possam riscar uns aos outros. Feche o cordão delicadamente e mantenha a bolsa longe de umidade.",
        "quantidadeInicial": 15
    },
    {
        "referencia": "acessorio-caixa-baralho",
        "categoria": "Tarot",
        "nome": "Caixa de Madeira para Tarot – Lua Tripla",
        "descricao": "Caixa de madeira com símbolo da lua tripla entalhado na tampa, criada para guardar baralhos de tarot e pequenos objetos de valor simbólico. Um refúgio especial para suas cartas.",
        "preco": "44.90",
        "imagem": "https://i.pinimg.com/736x/5f/67/80/5f6780a3826cb4c4448094db05e8611a.jpg",
        "modoDeUso": "Acomode o baralho em seu interior após cada leitura e mantenha a caixa em local seco. Use-a também para guardar pequenos registros, amuletos ou acessórios de consulta.",
        "quantidadeInicial": 6
    },
    {
        "referencia": "cristal-esfera",
        "categoria": "Cristais",
        "nome": "Esfera de Cristal – Janela da Contemplação",
        "descricao": "Esfera de cristal translúcida sobre base prata, tradicionalmente usada como ponto de foco para meditação e contemplação. Uma peça de presença marcante para o altar ou a mesa de leituras.",
        "preco": "96.00",
        "imagem": "https://i.pinimg.com/736x/d6/03/6b/d6036be81e43a3febda154a51441d468.jpg",
        "modoDeUso": "Apoie sobre a base em superfície estável e longe da luz solar direta, que pode concentrar calor. Use como ponto de foco para respirar e silenciar a mente; limpe apenas com pano macio e seco.",
        "quantidadeInicial": 4
    },
    {
        "referencia": "utensilio-caldeirao",
        "categoria": "Utensílios",
        "nome": "Caldeirão de Ferro – Preparos e Infusões",
        "descricao": "Caldeirão de ferro fundido com alças e três pés, símbolo clássico das tradições de bruxaria e do preparo de ervas. Ideal para queimar resinas e ervas secas em recipiente seguro ou compor a decoração do altar.",
        "preco": "89.90",
        "imagem": "https://i.pinimg.com/736x/60/51/51/60515126fdd84006b107533fe9b4a1c9.jpg",
        "modoDeUso": "Use sobre superfície resistente ao calor e nunca o deixe sem supervisão com fogo ou brasa. Mantenha longe de crianças e animais e seque bem após lavar para evitar ferrugem.",
        "quantidadeInicial": 5
    },
    {
        "referencia": "utensilio-frasco-pocao",
        "categoria": "Utensílios",
        "nome": "Frasco Boticário – Elixires e Ervas",
        "descricao": "Frasco de vidro com rolha de cortiça para guardar ervas, sais aromáticos, óleos e composições do seu altar. Um toque de boticário antigo para organizar seus ingredientes com charme.",
        "preco": "22.90",
        "imagem": "https://i.pinimg.com/736x/1c/14/ba/1c14baced5a85c656edec20242f75c09.jpg",
        "modoDeUso": "Higienize e seque antes de usar. Identifique o conteúdo com etiqueta e data, mantenha longe da luz direta e fora do alcance de crianças; não armazene substâncias para consumo sem orientação adequada.",
        "quantidadeInicial": 14
    }
];

module.exports = catalogo;