/* ==========================================================================
   ECODATA IA GLOBAL — ENERGY COMMAND CENTER
   Core Javascript logic, Embedded Datasets, Chart rendering, & Map simulators
   ========================================================================== */

// Embedded central dataset containing all required real numbers, projections, and qualitative scores
const dashboardData = {
    globalMetrics: [
        {
            id: 1,
            title: "Consumo Global de Data Centers em 2024",
            value: 415,
            unit: "TWh",
            type: "Dado real",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Data centers consumiram cerca de 415 TWh de eletricidade em 2024 globalmente.",
            category: "Mundo"
        },
        {
            id: 2,
            title: "Fatia do Consumo Global de Eletricidade em 2024",
            value: 1.5,
            unit: "%",
            type: "Dado real",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Data centers representaram cerca de 1,5% do consumo total de eletricidade mundial em 2024.",
            category: "Mundo"
        },
        {
            id: 3,
            title: "Projeção Global para 2030",
            value: 945,
            unit: "TWh",
            type: "Projeção",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "O consumo global de eletricidade por data centers pode mais que dobrar até 2030.",
            category: "Mundo"
        },
        {
            id: 4,
            title: "Projeção Global para 2035",
            value: 1200,
            unit: "TWh",
            type: "Projeção",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "O consumo elétrico global pode alcançar cerca de 1.200 TWh até 2035 no IEA Base Case.",
            category: "Mundo"
        },
        {
            id: 5,
            title: "Taxa de Crescimento Anual Global (2024–2030)",
            value: 15,
            unit: "%",
            type: "Projeção",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "A demanda elétrica de data centers está projetada para crescer cerca de 15% ao ano de 2024 a 2030.",
            category: "Mundo"
        },
        {
            id: 6,
            title: "Emissões Indiretas de CO2 Atuais",
            value: 180,
            unit: "Mt CO2",
            type: "Dado real",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Estimativa global de emissões indiretas de CO2 decorrentes de data centers hoje.",
            category: "Água e emissões"
        },
        {
            id: 7,
            title: "Consumo Total de Eletricidade no Brasil (2024)",
            value: 561.6,
            unit: "TWh",
            type: "Dado real",
            source: "EPE — Anuário Estatístico de Energia Elétrica 2025",
            sourceUrl: "https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/anuario-estatistico-de-energia-eletrica",
            description: "Consumo elétrico nacional total medido em toda a rede brasileira em 2024.",
            category: "Brasil"
        },
        {
            id: 8,
            title: "Consumo Nacional de Eletricidade (Março/2026)",
            value: 48886,
            unit: "GWh",
            type: "Dado real",
            source: "EPE — Resenha Mensal do Mercado de Energia Elétrica, março de 2026",
            sourceUrl: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda",
            description: "Demanda nacional total apurada no mês de março de 2026.",
            category: "Brasil"
        },
        {
            id: 9,
            title: "Consumo Nacional Março/2026 Convertido",
            value: 48.886,
            unit: "TWh",
            type: "Estimativa educativa",
            source: "EPE (Conversão)",
            sourceUrl: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda",
            description: "Conversão educativa de 48.886 GWh apurados para a escala de Terawatts-hora.",
            category: "Brasil"
        },
        {
            id: 10,
            title: "Variação do Consumo Nacional (Mar 2026 vs Mar 2025)",
            value: -2.3,
            unit: "%",
            type: "Dado real",
            source: "EPE — Resenha Mensal",
            sourceUrl: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda",
            description: "Desaceleração pontual de -2,3% observada na rede nacional comparando março/26 com março/25.",
            category: "Brasil"
        },
        {
            id: 11,
            title: "Consumo Acumulado 12 Meses (Até Março/2026)",
            value: 566242,
            unit: "GWh",
            type: "Dado real",
            source: "EPE — Resenha Mensal",
            sourceUrl: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda",
            description: "Soma do consumo verificado nos últimos 12 meses finalizados em março de 2026.",
            category: "Brasil"
        },
        {
            id: 12,
            title: "Consumo Acumulado 12 Meses Convertido",
            value: 566.242,
            unit: "TWh",
            type: "Estimativa educativa",
            source: "EPE (Conversão)",
            sourceUrl: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda",
            description: "Conversão de 566.242 GWh acumulados para a escala macro de TWh.",
            category: "Brasil"
        },
        {
            id: 13,
            title: "Pegada Hídrica Indireta de Data Centers nos EUA (2023)",
            value: 800,
            unit: "Bilhões L",
            type: "Dado real",
            source: "Lawrence Berkeley National Laboratory (2024)",
            sourceUrl: "https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report",
            description: "Quase 800 bilhões de litros de pegada hídrica indireta gerados a partir do consumo de 176 TWh nos EUA.",
            category: "Água e emissões"
        },
        {
            id: 14,
            title: "Emissões de GEE de Data Centers nos EUA (2023)",
            value: 61,
            unit: "Bilhões kg CO2e",
            type: "Dado real",
            source: "Lawrence Berkeley National Laboratory (2024)",
            sourceUrl: "https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report",
            description: "Emissões indiretas brutas vinculadas à matriz elétrica que alimenta os clusters nos Estados Unidos.",
            category: "Água e emissões"
        },
        {
            id: 15,
            title: "Intensidade Média Hídrica Indireta (EUA)",
            value: 4.52,
            unit: "L/kWh",
            type: "Dado real",
            source: "Lawrence Berkeley National Laboratory (2024)",
            sourceUrl: "https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report",
            description: "Consumo médio indireto de água de 4,52 litros por cada quilowatt-hora consumido.",
            category: "Água e emissões"
        },
        {
            id: 16,
            title: "Intensidade Média de Emissões (EUA)",
            value: 0.34,
            unit: "kg CO2e/kWh",
            type: "Dado real",
            source: "Lawrence Berkeley National Laboratory (2024)",
            sourceUrl: "https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report",
            description: "Fator médio de emissão de 0,34 kg de CO2 equivalente por cada kWh alocado nos data centers.",
            category: "Água e emissões"
        },
        {
            id: 17,
            title: "Geração Elétrica Necessária para Data Centers (2024)",
            value: 460,
            unit: "TWh",
            type: "Cenário",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Geração total primária bruta demandada na fonte para suprir as perdas e alimentar a carga final.",
            category: "Mundo"
        },
        {
            id: 18,
            title: "Geração Projetada Necessária para 2030",
            value: 1000,
            unit: "TWh",
            type: "Projeção",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Projeção indica que mais de 1.000 TWh de geração serão exigidos primariamente em 2030.",
            category: "Mundo"
        },
        {
            id: 19,
            title: "Geração Projetada Necessária para 2035",
            value: 1300,
            unit: "TWh",
            type: "Projeção",
            source: "IEA — Energy and AI",
            sourceUrl: "https://www.iea.org/reports/energy-and-ai",
            description: "Geração elétrica bruta para suprir a expansão global de infraestrutura no horizonte de 2035.",
            category: "Mundo"
        },
        {
            id: 20,
            title: "Consumo de Data Centers na Irlanda (2024)",
            value: 6969,
            unit: "GWh",
            type: "Dado real",
            source: "Ireland Central Statistics Office (CSO)",
            sourceUrl: "https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/",
            description: "Consumo metrado anual oficial do setor, atingindo patamar crítico na rede daquele país.",
            category: "Países"
        }
    ],

    regionalShare2024: {
        labels: ["Estados Unidos", "China", "Europa", "Resto do Mundo"],
        percentages: [45, 25, 15, 15],
        calculatedTWh: [186.75, 103.75, 62.25, 62.25] // estimativa educativa calculada a partir de 415 TWh
    },

    regionalGrowth2030: {
        labels: ["Estados Unidos", "China", "Europa", "Japão"],
        twhGrowth: [240, 175, 45, 15],
        pctGrowth: [130, 170, 70, 80]
    },

    usHistoricalProjected: {
        years: ["2014", "2023", "2028 Inferior", "2028 Superior"],
        twh: [58, 176, 325, 580],
        share: [2.0, 4.4, 6.7, 12.0]
    },

    irelandSeries: {
        years: ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"],
        gwh: [1238, 1480, 1760, 2180, 2488, 3028, 4010, 5270, 6335, 6969],
        share: [5, 6, 7, 8, 9, 11, 14, 18, 21, 22]
    },

    brazilCurrentData: {
        regionalVariationMarch2026: {
            labels: ["Norte", "Nordeste", "Centro-Oeste", "Sul", "Sudeste"],
            variation: [9.0, 0.4, 0.2, -1.7, -5.5]
        },
        marketShareMarch2026: {
            labels: ["Mercado Livre (ACL)", "Mercado Regulado (ACR)"],
            gwh: [21887, 26999],
            percentages: [44.8, 55.2]
        }
    },

    brazilPDE2035: {
        scenarios: {
            lower: { twh: 872, specialLoads: 1.2, avgGw: 104, pressure: 60, rec: "Otimização local e monitoramento ativo." },
            reference: { twh: 939, specialLoads: 7.0, avgGw: 115, pressure: 75, rec: "Reforço planejado de subestações e PPAs dedicados." },
            upper: { twh: 1118, specialLoads: 12.9, avgGw: 138, pressure: 92, rec: "Ação crítica: Expansão massiva de geração dedicada e baterias." }
        },
        sectorsReference: {
            labels: ["Comercial e Serviços", "Residencial", "Industrial", "Outras Classes"],
            twh: [179, 254, 272, 136]
        }
    },

    locationProfiles: {
        "Brasil": {
            coordinates: [-14.2350, -51.9253],
            realContext: [
                "Brasil pode atingir 939 TWh de consumo elétrico em 2035 no cenário referência.",
                "Cargas especiais podem representar de 1,2% a 12,9% da demanda em 2035."
            ],
            strengths: ["Elevado potencial renovável", "Vasta experiência hidrelétrica", "Forte expansão eólica e solar no Nordeste"],
            risks: ["Planejamento de rede e conexão", "Morosidade de licenciamento", "Transparência de métricas", "Estratégia territorial de data centers"],
            bestModel: "Data center no interior alimentado por renováveis",
            bestCooling: "Resfriamento líquido direto e free cooling onde o clima permitir",
            qualitativeScores: {
                renewablePotential: 5,
                gridPressure: 3,
                coolingAdvantage: 3,
                waterRisk: 3,
                logisticsDifficulty: 3,
                regulatoryDifficulty: 3,
                overallViability: 78
            },
            mainRisksText: "Gargalos pontuais de transmissão e lentidão na aprovação de novas subestações.",
            recommendationsText: "Fomentar contratos corporativos de I-RECs e aproximar clusters de usinas solares."
        },
        "Estados Unidos": {
            coordinates: [37.0902, -95.7129],
            realContext: [
                "EUA detiveram 45% do consumo global de eletricidade de data centers em 2024.",
                "O consumo do setor pode crescer em +240 TWh até 2030."
            ],
            strengths: ["Infraestrutura digital extremamente robusta", "Sede dos maiores provedores de nuvem", "Avançado planejamento de rede em algumas zonas"],
            risks: ["Altíssima pressão de demanda agregada", "Restrições agudas em redes locais", "Estresse hídrico severo em estados do oeste"],
            bestModel: "Data center otimizado para rede regional ou movido a renováveis dedicadas",
            bestCooling: "Resfriamento líquido de malha fechada e free cooling em zonas frias",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 5,
                coolingAdvantage: 3,
                waterRisk: 4,
                logisticsDifficulty: 2,
                regulatoryDifficulty: 3,
                overallViability: 75
            },
            mainRisksText: "Saturação rápida de transformadores e oposição pública sobre uso de água potável.",
            recommendationsText: "Acelerar adoção de refrigeração líquida sem evaporação e baterias em escala."
        },
        "China": {
            coordinates: [35.8617, 104.1954],
            realContext: [
                "China deteve 25% do consumo global de eletricidade de data centers em 2024.",
                "Crescimento até 2030 pode alcançar +175 TWh."
            ],
            strengths: ["Rápida expansão de infraestrutura bruta", "Capacidade industrial de altíssima escala"],
            risks: ["Pressão de crescimento monumental", "Desafio de planejamento energético", "Emissões dependentes do mix de carvão da rede"],
            bestModel: "Hyperscale planejado centralmente ou data centers regionais integrados a eólica/solar",
            bestCooling: "Resfriamento líquido direto e ar otimizado",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 5,
                coolingAdvantage: 3,
                waterRisk: 3,
                logisticsDifficulty: 2,
                regulatoryDifficulty: 4,
                overallViability: 72
            },
            mainRisksText: "Pegada de carbono elevada se conectado à rede primária a carvão.",
            recommendationsText: "Migração acelerada para as províncias do oeste ricas em energia eólica e solar."
        },
        "Europa": {
            coordinates: [54.5260, 15.2551],
            realContext: [
                "Europa deteve 15% do consumo global de eletricidade de data centers em 2024.",
                "Crescimento projetado até 2030 é de cerca de +45 TWh."
            ],
            strengths: ["Regulamentação ambiental severa e madura", "Rede de baixo carbono em diversas regiões", "Forte incentivo para reaproveitamento de calor"],
            risks: ["Limitações estritas de uso de solo", "Congestionamento de rede", "Licenciamento demorado e complexo"],
            bestModel: "Data center urbano com reaproveitamento de calor ou apoiado por energia nuclear/renovável",
            bestCooling: "Free cooling contínuo, líquido e exportação de calor rejeitado",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 4,
                coolingAdvantage: 4,
                waterRisk: 3,
                logisticsDifficulty: 3,
                regulatoryDifficulty: 5,
                overallViability: 76
            },
            mainRisksText: "Moratórias locais de construção devido à falta de capacidade de transmissão.",
            recommendationsText: "Mandatar conexão obrigatória com redes de aquecimento distrital residencial."
        },
        "Japão": {
            coordinates: [36.2048, 138.2529],
            realContext: [
                "Demanda de data centers no Japão pode crescer em +15 TWh até 2030."
            ],
            strengths: ["Ecossistema tecnológico altamente avançado", "Demanda digital extremamente madura"],
            risks: ["Restrições severas de solo terrestre", "Segurança energética nacional", "Resiliência a desastres naturais (terremotos)"],
            bestModel: "Data center vertical compacto de altíssima eficiência ou modelo costeiro resiliente",
            bestCooling: "Resfriamento líquido e imersão para adensamento máximo",
            qualitativeScores: {
                renewablePotential: 3,
                gridPressure: 4,
                coolingAdvantage: 3,
                waterRisk: 3,
                logisticsDifficulty: 4,
                regulatoryDifficulty: 4,
                overallViability: 67
            },
            mainRisksText: "Custo altíssimo de eletricidade e vulnerabilidade sísmica de cabos.",
            recommendationsText: "Investir em isolamento sísmico de ponta e refrigeração líquida compacta."
        },
        "Irlanda": {
            coordinates: [53.1424, -7.6921],
            realContext: [
                "Data centers consumiram 6.969 GWh na Irlanda em 2024.",
                "Representaram 22% de toda a eletricidade metrada do país."
            ],
            strengths: ["Hub de conectividade digital atlântica", "Clima temperado frio muito favorável"],
            risks: ["Pressão extraordinária e insustentável na rede elétrica local", "Preocupação social e regulatória aguda"],
            bestModel: "Expansão estritamente limitada por cota de rede com geração própria de backup",
            bestCooling: "Free cooling e resfriamento líquido direto",
            qualitativeScores: {
                renewablePotential: 3,
                gridPressure: 5,
                coolingAdvantage: 4,
                waterRisk: 3,
                logisticsDifficulty: 2,
                regulatoryDifficulty: 5,
                overallViability: 58
            },
            mainRisksText: "Risco de apagão e rejeição absoluta de licenças de novas conexões.",
            recommendationsText: "Exigir que novos players construam geração eólica própria off-grid adicional."
        },
        "Sudeste Asiático": {
            coordinates: [1.3521, 103.8198],
            realContext: [
                "A demanda de eletricidade por data centers no Sudeste Asiático deve mais que dobrar até 2030."
            ],
            strengths: ["Crescimento digital explosivo", "Conectividade estratégica regional vital"],
            risks: ["Clima equatorial quente e úmido adverso", "Alta demanda de refrigeração", "Estresse de solo e água em alguns hubs"],
            bestModel: "Instalação movida a PPAs limpos com resfriamento líquido agressivo",
            bestCooling: "Resfriamento líquido direto ao chip e imersão",
            qualitativeScores: {
                renewablePotential: 3,
                gridPressure: 4,
                coolingAdvantage: 2,
                waterRisk: 4,
                logisticsDifficulty: 3,
                regulatoryDifficulty: 3,
                overallViability: 62
            },
            mainRisksText: "Consumo extremo de energia apenas para desumidificar e resfriar o ar.",
            recommendationsText: "Banir chillers tradicionais a ar em prol de imersão completa selada."
        },
        "Regiões frias": {
            coordinates: [64.9631, -19.0208],
            realContext: [
                "Climas frios reduzem os requisitos de resfriamento, mas a fonte de energia e o acesso à rede de fibra continuam sendo primordiais."
            ],
            strengths: ["Vantagem térmica natural esmagadora", "Potencial de free cooling irrestrito durante 365 dias"],
            risks: ["Distância geográfica dos grandes centros de consumo", "Dificuldade logística de hardware", "Dependência de fibra submarina longa"],
            bestModel: "Instalação voltada para cargas de treinamento de IA assíncronas",
            bestCooling: "Free cooling direto de ar externo filtrado",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 2,
                coolingAdvantage: 5,
                waterRisk: 2,
                logisticsDifficulty: 4,
                regulatoryDifficulty: 3,
                overallViability: 74
            },
            mainRisksText: "Rompimento acidental de cabos de fibra óptica submarinos únicos.",
            recommendationsText: "Focar em tarefas que não exigem latência em tempo real (treinamento de modelos LLM)."
        },
        "Regiões costeiras": {
            coordinates: [38.7223, -9.1393],
            realContext: [
                "Áreas costeiras permitem eólica offshore e resfriamento marinho, mas exigem licenciamento rigoroso e blindagem climática."
            ],
            strengths: ["Proximidade a cabos submarinos e populações", "Potencial de captação de água oceânica profunda"],
            risks: ["Inundações costeiras e elevação do nível do mar", "Corrosão acelerada por maresia", "Tempestades severas"],
            bestModel: "Data center costeiro blindado ou piloto submarino de pesquisa",
            bestCooling: "Trocadores de calor de titânio com água do mar e circuito fechado",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 3,
                coolingAdvantage: 4,
                waterRisk: 3,
                logisticsDifficulty: 4,
                regulatoryDifficulty: 5,
                overallViability: 70
            },
            mainRisksText: "Danos estruturais por intempéries climáticas severas e corrosão de hardware.",
            recommendationsText: "Elevação de cota de fundação e uso exclusivo de circuitos fechados de titânio."
        },
        "Regiões com restrição hídrica": {
            coordinates: [23.6345, -102.5528],
            realContext: [
                "Regiões com estresse hídrico exigem mandatoriamente estratégias de refrigeração que eliminem o consumo direto de água."
            ],
            strengths: ["Alta irradiação solar disponível para geração fotovoltaica própria"],
            risks: ["Escassez hídrica absoluta", "Temperaturas ambientes elevadas", "Conflito social pelo uso de água"],
            bestModel: "Data center dry-cooled (resfriamento a seco) ou com líquido de circuito selado",
            bestCooling: "Resfriamento a seco (radiadores) ou imersão total sem evaporação",
            qualitativeScores: {
                renewablePotential: 4,
                gridPressure: 3,
                coolingAdvantage: 1,
                waterRisk: 5,
                logisticsDifficulty: 3,
                regulatoryDifficulty: 4,
                overallViability: 50
            },
            mainRisksText: "Proibição sumária de operação por autoridades de gestão de recursos hídricos.",
            recommendationsText: "Adoção imperativa de dry-coolers mecânicos com PUE compensado por painéis solares."
        }
    },

    solutionsBoard: [
        { title: "Energia Renovável Dedicada (PPAs)", cost: "Alto", diff: "Média", impact: "Maior impacto", speed: "Longo Prazo", resp: "Engenheiro de Energia", result: "Emissões de Escopo 2 reduzidas a zero via I-RECs auditáveis." },
        { title: "Aceleradores e Servidores Eficientes", cost: "Alto", diff: "Média", impact: "Maior impacto", speed: "Médio", resp: "Arquiteto de Hardware", result: "Mais teraflops por watt consumido através de gestão de clock dinâmica." },
        { title: "Resfriamento Inteligente Líquido (DLC)", cost: "Alto", diff: "Alta", impact: "Maior impacto", speed: "Médio", resp: "Especialista Térmico", result: "PUE reduzido de 1.6 para cerca de 1.15 eliminando chillers a ar." },
        { title: "Reaproveitamento de Calor Dissipado", cost: "Alto", diff: "Alta", impact: "Melhor longo prazo", speed: "Longo Prazo", resp: "Consultor de Infraestrutura", result: "Economia circular com venda ou doação de água quente para indústrias." },
        { title: "Monitoramento por Sensores em Tempo Real", cost: "Baixo", diff: "Baixa", impact: "Menor custo", speed: "Mais rápido", resp: "Analista de Telemetria", result: "Identificação instantânea de ineficiências e pontos quentes (hotspots)." },
        { title: "Transparência e Relatórios Públicos", cost: "Baixo", diff: "Baixa", impact: "Mais transparente", speed: "Mais rápido", resp: "Gerente de Sustentabilidade", result: "Aumento da confiança pública e conformidade com normas ESG e governamentais." },
        { title: "Planejamento Territorial Prévio", cost: "Médio", diff: "Média", impact: "Melhor longo prazo", speed: "Longo Prazo", resp: "Especialista Geoespacial", result: "Prevenção de saturação de rede instalando longe de zonas de gargalo." },
        { title: "Otimização de Algoritmos e Modelos IA", cost: "Baixo", diff: "Alta", impact: "Menor custo", speed: "Mais rápido", resp: "Cientista de Dados", result: "Redução de até 40% nas operações computacionais por inferência com quantização." },
        { title: "Contratos Flexíveis de Demanda (DR)", cost: "Baixo", diff: "Média", impact: "Menor custo", speed: "Mais rápido", resp: "Gestor de Operações", result: "Redução da carga em horários de pico do sistema elétrico nacional." }
    ],

    sourcesList: [
        { name: "IEA — Energy and AI", dataUsed: "Consumo global 415 TWh, projeções 2030/2035, crescimento anual, participação regional, componentes e emissões.", type: "Agência Internacional Oficial", reliability: "Altíssima", link: "https://www.iea.org/reports/energy-and-ai" },
        { name: "LBNL / U.S. Department of Energy", dataUsed: "Série histórica dos EUA, projeções 2028, pegada hídrica, emissões e intensidades por kWh.", type: "Laboratório Nacional de Pesquisa", reliability: "Altíssima", link: "https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report" },
        { name: "Ireland Central Statistics Office", dataUsed: "Série anual de eletricidade metered 2015–2024, 6.969 GWh e 22% da rede em 2024.", type: "Órgão Estatístico Governamental", reliability: "Altíssima", link: "https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/" },
        { name: "EPE — Anuário Estatístico de Energia Elétrica 2025", dataUsed: "Consumo total de energia elétrica no Brasil em 2024: 561,6 TWh.", type: "Empresa de Pesquisa Energética", reliability: "Altíssima", link: "https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/anuario-estatistico-de-energia-eletrica" },
        { name: "EPE — Resenha Mensal do Mercado de Energia Elétrica, março de 2026", dataUsed: "Consumo nacional de 48.886 GWh, variação de -2,3% e mercado livre/regulado.", type: "Boletim Mensal Oficial", reliability: "Altíssima", link: "https://www.epe.gov.br/pt/imprensa/noticias/resenha-mensal-consumo-de-eletricidade-retrai-em-marco-pelo-segundo-mes-consecutivo-todas-as-classes-consomem-menos-outros-consumos-e-residencias-lideram-a-queda" },
        { name: "MME/EPE — PDE 2035", dataUsed: "Cenários de 872, 939 e 1.118 TWh; crescimento médio; setores e cargas especiais.", type: "Plano Decenal Governamental", reliability: "Altíssima", link: "https://www.epe.gov.br/sites-pt/publicacoes-dados-abertos/publicacoes/PublicacoesArquivos/publicacao-894/PDE%202035_Caderno_Demanda_Eletricidade_rev_mme_20250914.pdf" },
        { name: "Microsoft — Project Natick", dataUsed: "Prós, contras e viabilidade de data centers submersos movidos por energia offshore renovável.", type: "Projeto Experimental Corporativo", reliability: "Alta / contextual", link: "https://www.microsoft.com/en-us/research/project/natick/" },
        { name: "ASCEND / Thales Alenia Space / Horizon Europe", dataUsed: "Estudo de viabilidade de data centers orbitais e avaliação ambiental comparativa.", type: "Estudo de Viabilidade Experimental", reliability: "Teórica / experimental", link: "https://ascend-horizon.eu/data-centres-in-space/" },
        { name: "Reuters", dataUsed: "Contexto crítico sobre custos, manutenção e incerteza comercial de data centers espaciais.", type: "Agência de Notícias Independente", reliability: "Alta / contextual", link: "https://www.reuters.com/business/energy/data-centres-space-jeff-bezos-thinks-its-possible-2025-10-03/" },
        { name: "OpenStreetMap", dataUsed: "Tiles cartográficos reais usados nos mapas do Brasil e do simulador global.", type: "Mapeamento Colaborativo Aberto", reliability: "Alta para visualização", link: "https://www.openstreetmap.org/" },
        { name: "Leaflet.js", dataUsed: "Biblioteca usada para mapas interativos, marcadores, camadas e popups.", type: "Biblioteca Open Source", reliability: "Alta", link: "https://leafletjs.com/" },
        { name: "Natural Earth", dataUsed: "Referência recomendada para melhorias futuras com limites mundiais e camadas geográficas.", type: "Base Geográfica Aberta", reliability: "Alta", link: "https://www.naturalearthdata.com/" },
        { name: "IBGE — Malhas Territoriais", dataUsed: "Referência recomendada para evolução futura com GeoJSON oficial do Brasil.", type: "Base Geográfica Oficial Brasileira", reliability: "Altíssima", link: "https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais.html" }
    ]
};

/* ==========================================================================
   INITIALIZATION & EVENT BINDING
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initOfflineCheck();
    initBackgroundParticles();
    initAnimatedCounters();
    populateFilterableDataCards("all");
    initCharts();
    initLeafletMaps();
    initScenarioSelector();
    initSubseaCalculator();
    initLogisticsAnalyzer();
    initRiskEngine();
    initSolutionsBoard("all");
    initGreenPlanGenerator();
    bindMicrointeractions();
});

/* ==========================================================================
   1. OFFLINE FALLBACK CHECK
   ========================================================================== */
function initOfflineCheck() {
    const checkConn = () => {
        const msgBr = document.getElementById("map-fallback-msg-br");
        const msgWorld = document.getElementById("map-fallback-msg-world");
        if (!navigator.onLine) {
            if(msgBr) msgBr.classList.remove("hidden");
            if(msgWorld) msgWorld.classList.remove("hidden");
        } else {
            if(msgBr) msgBr.classList.add("hidden");
            if(msgWorld) msgWorld.classList.add("hidden");
        }
    };
    checkConn();
    window.addEventListener("offline", checkConn);
    window.addEventListener("online", checkConn);
}

/* ==========================================================================
   2. BACKGROUND PARTICLES
   ========================================================================== */
function initBackgroundParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    const count = window.innerWidth < 768 ? 15 : 35;
    
    for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "absolute rounded-full pointer-events-none";
        // Randomize dimensions and glow colors
        const size = Math.random() * 3 + 1;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        
        const colors = ["rgba(6,182,212,0.4)", "rgba(16,185,129,0.3)", "rgba(59,130,246,0.3)"];
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.boxShadow = `0 0 ${size * 2}px ${p.style.backgroundColor}`;
        
        // Custom movement duration
        const duration = Math.random() * 20 + 10;
        p.style.animation = `floatParticle ${duration}s linear infinite alternate`;
        container.appendChild(p);
    }

    // Insert inline styles for custom particle floats
    const style = document.createElement("style");
    style.innerHTML = `
        @keyframes floatParticle {
            0% { transform: translateY(0px) translateX(0px); opacity: 0.2; }
            50% { opacity: 0.7; }
            100% { transform: translateY(-100px) translateX(${Math.random() * 50 - 25}px); opacity: 0.2; }
        }
    `;
    document.head.appendChild(style);
}

/* ==========================================================================
   3. ANIMATED KPI COUNTERS
   ========================================================================== */
function initAnimatedCounters() {
    const counters = document.querySelectorAll(".counter-value");
    const speed = 40; // lower is faster

    const animate = (counter) => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(() => animate(counter), 30);
        } else {
            counter.innerText = target;
        }
    };

    // Intersection Observer to run when elements become visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.innerText = "0";
                animate(el);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   4. FILTERABLE EXPLORATORY DATA CARDS
   ========================================================================== */
function populateFilterableDataCards(filterTag) {
    const container = document.getElementById("data-cards-container");
    if (!container) return;
    container.innerHTML = "";

    const filtered = dashboardData.globalMetrics.filter(item => {
        if (filterTag === "all") return true;
        return item.type === filterTag || item.category === filterTag;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="p-4 text-center text-slate-500 col-span-full font-mono text-xs">Nenhuma métrica encontrada para o filtro selecionado.</div>`;
        return;
    }

    filtered.forEach(item => {
        let typeBg = "bg-slate-800 text-cyan-300 border-cyan-800";
        if (item.type === "Projeção") typeBg = "bg-amber-950 text-amber-300 border-amber-800";
        if (item.type === "Cenário") typeBg = "bg-indigo-950 text-indigo-300 border-indigo-800";
        if (item.type === "Estimativa educativa") typeBg = "bg-emerald-950 text-emerald-300 border-emerald-800";

        const card = document.createElement("div");
        card.className = "p-5 rounded-xl bg-[#091026] border border-slate-800 flex flex-col justify-between hover:border-cyan-500/40 transition-all";
        card.innerHTML = `
            <div>
                <div class="flex items-start justify-between gap-2 mb-2">
                    <span class="px-2 py-0.5 rounded text-[9px] font-mono font-bold ${typeBg} uppercase tracking-wider">${item.type}</span>
                    <span class="text-[10px] text-slate-500 font-mono">${item.category}</span>
                </div>
                <h4 class="text-sm font-bold text-white font-rajdhani leading-tight mb-1">${item.title}</h4>
                <p class="text-xs text-slate-400 leading-relaxed mb-4">${item.description}</p>
            </div>
            <div>
                <div class="flex items-baseline gap-1 mb-2">
                    <span class="text-2xl font-bold font-mono text-cyan-400">${item.value}</span>
                    <span class="text-xs font-bold text-slate-400 font-mono">${item.unit}</span>
                </div>
                <div class="pt-2 border-t border-slate-800/80 text-[9px] text-slate-500 flex justify-between items-center font-mono">
                    ${item.sourceUrl && item.sourceUrl !== "#" ? `<a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" class="truncate max-w-[180px] text-cyan-400 hover:underline" title="Abrir fonte real">Fonte: ${item.source}</a>` : `<span class="truncate max-w-[180px]">Fonte: ${item.source}</span>`}
                    <span class="text-slate-400 font-bold">Verificado</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Bind filter button events
    const buttons = document.querySelectorAll(".btn-filter");
    buttons.forEach(btn => {
        btn.onclick = () => {
            buttons.forEach(b => b.classList.remove("filter-active", "bg-cyan-950", "text-cyan-300", "border-cyan-500"));
            buttons.forEach(b => b.classList.add("bg-slate-800", "text-slate-300", "border-slate-700"));
            
            btn.classList.add("filter-active", "bg-cyan-950", "text-cyan-300", "border-cyan-500");
            btn.classList.remove("bg-slate-800", "text-slate-300", "border-slate-700");
            
            const tag = btn.getAttribute("data-filter");
            populateFilterableDataCards(tag);
        };
    });
}

/* ==========================================================================
   5. CHART.JS VISUAL MODULES RENDERING (CHARTS 1 TO 16)
   ========================================================================== */
// Global styling configuration to guarantee excellent contrast in dark theme
Chart.defaults.color = "#94a3b8";
Chart.defaults.borderColor = "rgba(30, 41, 59, 0.6)";
Chart.defaults.font.family = "'Inter', sans-serif";

let renderedCharts = {};

function initCharts() {
    renderGlobalConsumptionChart();
    renderGlobalShareDonut();
    renderGlobalGrowthLine();
    renderRegionalShareChart();
    renderRegionalTwhChart();
    renderRegionalGrowthChart();
    renderUsTwhChart();
    renderUsShareChart();
    renderIrelandGwhChart();
    renderIrelandShareChart();
    renderGenerationNeededChart();
    renderBrazilMarketChart();
    renderBrazilRegionalChart();
    renderPdeScenariosChart();
    renderPdeSectorsChart();
    renderPdeSpecialChart();
    renderSimulatorProfileRadar("Brasil"); // Initial profile
}

// Module 1: Global Consumption Chart
function renderGlobalConsumptionChart() {
    const ctx = document.getElementById("chart-global-consumption");
    if (!ctx) return;
    renderedCharts["globalConsumption"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["2024 Real", "2030 Projeção", "2035 Projeção"],
            datasets: [{
                label: "Consumo Global (TWh)",
                data: [415, 945, 1200],
                backgroundColor: ["rgba(6, 182, 212, 0.8)", "rgba(245, 158, 11, 0.8)", "rgba(239, 68, 68, 0.8)"],
                borderColor: ["#06b6d4", "#f59e0b", "#ef4444"],
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, grid: { color: "rgba(15, 23, 42, 0.6)" } } }
        }
    });
}

// Module 2: Global Share Donut
function renderGlobalShareDonut() {
    const ctx = document.getElementById("chart-global-share");
    if (!ctx) return;
    renderedCharts["globalShare"] = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Data Centers (1,5%)", "Restante Global (98,5%)"],
            datasets: [{
                data: [1.5, 98.5],
                backgroundColor: ["#10b981", "rgba(15, 23, 42, 0.8)"],
                borderColor: ["#050814", "#1e293b"],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 10 } } } },
            cutout: "75%"
        }
    });
}

// Module 3: Global Growth Line
function renderGlobalGrowthLine() {
    const ctx = document.getElementById("chart-global-growth");
    if (!ctx) return;
    renderedCharts["globalGrowth"] = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["2024", "2026", "2028", "2030", "2032", "2035"],
            datasets: [{
                label: "Curva Paramétrica (+15%/ano)",
                data: [415, 548, 725, 945, 1060, 1200],
                borderColor: "#00e5ff",
                backgroundColor: "rgba(0, 229, 255, 0.1)",
                fill: true,
                tension: 0.3,
                pointBackgroundColor: "#fff",
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { grid: { color: "rgba(15, 23, 42, 0.6)" } } }
        }
    });
}

// Module 4: Regional Share Chart
function renderRegionalShareChart() {
    const ctx = document.getElementById("chart-regional-share");
    if (!ctx) return;
    const dataObj = dashboardData.regionalShare2024;
    renderedCharts["regionalShare"] = new Chart(ctx, {
        type: "pie",
        data: {
            labels: dataObj.labels,
            datasets: [{
                data: dataObj.percentages,
                backgroundColor: ["#06b6d4", "#3b82f6", "#10b981", "#f59e0b"],
                borderColor: "#050814",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 10 } } } }
        }
    });
}

// Module 5: Estimated Regional TWh Chart
function renderRegionalTwhChart() {
    const ctx = document.getElementById("chart-regional-twh");
    if (!ctx) return;
    const dataObj = dashboardData.regionalShare2024;
    renderedCharts["regionalTwh"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: dataObj.labels,
            datasets: [{
                label: "Estimativa Educativa (TWh)",
                data: dataObj.calculatedTWh,
                backgroundColor: "rgba(16, 185, 129, 0.7)",
                borderColor: "#10b981",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

// Module 6: Regional Growth to 2030 Chart
function renderRegionalGrowthChart() {
    const ctx = document.getElementById("chart-regional-growth");
    if (!ctx) return;
    const dataObj = dashboardData.regionalGrowth2030;
    renderedCharts["regionalGrowth"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: dataObj.labels,
            datasets: [{
                label: "Acréscimo Bruto (TWh)",
                data: dataObj.twhGrowth,
                backgroundColor: "rgba(59, 130, 246, 0.7)",
                borderColor: "#3b82f6",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });
}

// Module 7: U.S. Historical / Projected Chart
function renderUsTwhChart() {
    const ctx = document.getElementById("chart-us-twh");
    if (!ctx) return;
    const dataObj = dashboardData.usHistoricalProjected;
    renderedCharts["usTwh"] = new Chart(ctx, {
        type: "line",
        data: {
            labels: dataObj.years,
            datasets: [{
                label: "Demanda EUA (TWh)",
                data: dataObj.twh,
                borderColor: "#f59e0b",
                backgroundColor: "rgba(245, 158, 11, 0.1)",
                fill: true,
                tension: 0.1,
                pointRadius: 5,
                pointBackgroundColor: "#f59e0b"
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 8: U.S. Share Chart
function renderUsShareChart() {
    const ctx = document.getElementById("chart-us-share");
    if (!ctx) return;
    const dataObj = dashboardData.usHistoricalProjected;
    renderedCharts["usShare"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: dataObj.years,
            datasets: [{
                label: "Fatia Nacional (%)",
                data: dataObj.share,
                backgroundColor: "rgba(239, 68, 68, 0.7)",
                borderColor: "#ef4444",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 9: Ireland Electricity Series
function renderIrelandGwhChart() {
    const ctx = document.getElementById("chart-ireland-gwh");
    if (!ctx) return;
    const dataObj = dashboardData.irelandSeries;
    renderedCharts["irelandGwh"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: dataObj.years,
            datasets: [{
                label: "Consumo Metrado (GWh)",
                data: dataObj.gwh,
                backgroundColor: "rgba(6, 182, 212, 0.6)",
                borderColor: "#06b6d4",
                borderWidth: 1
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 10: Ireland Share Series
function renderIrelandShareChart() {
    const ctx = document.getElementById("chart-ireland-share");
    if (!ctx) return;
    const dataObj = dashboardData.irelandSeries;
    renderedCharts["irelandShare"] = new Chart(ctx, {
        type: "line",
        data: {
            labels: dataObj.years,
            datasets: [{
                label: "Fatia na Rede (%)",
                data: dataObj.share,
                borderColor: "#10b981",
                backgroundColor: "rgba(16, 185, 129, 0.1)",
                fill: true,
                tension: 0.2,
                pointRadius: 4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 11: Energy Generation Needed Chart
function renderGenerationNeededChart() {
    const ctx = document.getElementById("chart-generation-needed");
    if (!ctx) return;
    renderedCharts["generationNeeded"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["2024", "2030", "2035"],
            datasets: [{
                label: "Geração Bruta Requerida (TWh)",
                data: [460, 1050, 1300],
                backgroundColor: ["#3b82f6", "#8b5cf6", "#ec4899"],
                borderWidth: 0,
                borderRadius: 6
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 12: Brazil Market Share Donut
function renderBrazilMarketChart() {
    const ctx = document.getElementById("chart-brazil-market");
    if (!ctx) return;
    const dataObj = dashboardData.brazilCurrentData.marketShareMarch2026;
    renderedCharts["brazilMarket"] = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: dataObj.labels,
            datasets: [{
                data: dataObj.percentages,
                backgroundColor: ["#00e5ff", "#3b82f6"],
                borderColor: "#050814",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: "bottom", labels: { boxWidth: 10, font: { size: 10 } } } },
            cutout: "65%"
        }
    });
}

// Module 13: Brazil Regional Variation
function renderBrazilRegionalChart() {
    const ctx = document.getElementById("chart-brazil-regional");
    if (!ctx) return;
    const dataObj = dashboardData.brazilCurrentData.regionalVariationMarch2026;
    renderedCharts["brazilRegional"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: dataObj.labels,
            datasets: [{
                label: "Variação Anual (%)",
                data: dataObj.variation,
                backgroundColor: dataObj.variation.map(v => v >= 0 ? "rgba(16, 185, 129, 0.8)" : "rgba(239, 68, 68, 0.8)"),
                borderRadius: 4
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
            scales: { y: { grid: { color: "rgba(15, 23, 42, 0.6)" } } }
        }
    });
}

// Module 14: PDE Scenarios Bar Chart
function renderPdeScenariosChart() {
    const ctx = document.getElementById("chart-pde-scenarios");
    if (!ctx) return;
    const scObj = dashboardData.brazilPDE2035.scenarios;
    renderedCharts["pdeScenarios"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Inferior", "Referência", "Superior"],
            datasets: [{
                label: "Consumo 2035 (TWh)",
                data: [scObj.lower.twh, scObj.reference.twh, scObj.upper.twh],
                backgroundColor: ["rgba(6, 182, 212, 0.5)", "#00e5ff", "rgba(239, 68, 68, 0.7)"],
                borderRadius: 6
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 15: PDE Sectors Projection
function renderPdeSectorsChart() {
    const ctx = document.getElementById("chart-pde-sectors");
    if (!ctx) return;
    const secObj = dashboardData.brazilPDE2035.sectorsReference;
    renderedCharts["pdeSectors"] = new Chart(ctx, {
        type: "pie",
        data: {
            labels: secObj.labels,
            datasets: [{
                data: secObj.twh,
                backgroundColor: ["#00e5ff", "#3b82f6", "#10b981", "#f59e0b"],
                borderColor: "#050814",
                borderWidth: 2
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { boxWidth: 8, font: { size: 9 } } } } }
    });
}

// Module 16: PDE Special Loads Range
function renderPdeSpecialChart() {
    const ctx = document.getElementById("chart-pde-special");
    if (!ctx) return;
    renderedCharts["pdeSpecial"] = new Chart(ctx, {
        type: "bar",
        indexAxis: "y",
        data: {
            labels: ["Inferior", "Referência", "Superior"],
            datasets: [{
                label: "Fatia Cargas Especiais (%)",
                data: [1.2, 7.0, 12.9],
                backgroundColor: ["#3b82f6", "#f59e0b", "#ef4444"],
                borderRadius: 4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

// Module 20: Simulator Profile Radar Chart
function renderSimulatorProfileRadar(locationName) {
    const ctx = document.getElementById("chart-simulator-profile");
    if (!ctx) return;
    const loc = dashboardData.locationProfiles[locationName];
    if (!loc) return;

    const scores = loc.qualitativeScores;
    const dataValues = [
        scores.renewablePotential * 20,
        scores.gridPressure * 20,
        scores.coolingAdvantage * 20,
        scores.waterRisk * 20,
        scores.logisticsDifficulty * 20,
        scores.regulatoryDifficulty * 20
    ];

    if (renderedCharts["simRadar"]) {
        renderedCharts["simRadar"].data.datasets[0].data = dataValues;
        renderedCharts["simRadar"].data.datasets[0].label = `Perfil: ${locationName}`;
        renderedCharts["simRadar"].update();
        return;
    }

    renderedCharts["simRadar"] = new Chart(ctx, {
        type: "radar",
        data: {
            labels: ["Renováveis", "Pressão Rede", "Vantagem Frio", "Risco Água", "Dificuldade Log.", "Regulação"],
            datasets: [{
                label: `Perfil: ${locationName}`,
                data: dataValues,
                backgroundColor: "rgba(0, 229, 255, 0.2)",
                borderColor: "#00e5ff",
                pointBackgroundColor: "#10b981",
                borderWidth: 2,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                r: {
                    angleLines: { color: "rgba(15, 23, 42, 0.8)" },
                    grid: { color: "rgba(15, 23, 42, 0.8)" },
                    pointLabels: { color: "#94a3b8", font: { size: 9 } },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: { display: false }
                }
            }
        }
    });
}

/* ==========================================================================
   6. LEAFLET REAL INTERACTIVE MAPS (MODULES 18 & 19)
   ========================================================================== */
let mapBrazil = null;
let mapWorld = null;
let currentLayerFilter = "all";
let brazilMarkers = [];

function initLeafletMaps() {
    if (typeof L === "undefined") return;

    // A. Initialize Real Brazil Map (OSM Tiles)
    const containerBr = document.getElementById("leaflet-map-brazil");
    if (containerBr) {
        mapBrazil = L.map("leaflet-map-brazil", {
            center: [-14.2350, -51.9253],
            zoom: 4,
            minZoom: 3,
            maxZoom: 10
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Camadas educativas'
        }).addTo(mapBrazil);

        populateBrazilMarkers();

        // Bind interactive layer toggles
        const btns = document.querySelectorAll(".btn-map-layer");
        btns.forEach(btn => {
            btn.onclick = () => {
                btns.forEach(b => b.classList.remove("active", "bg-cyan-950"));
                btn.classList.add("active", "bg-cyan-950");
                currentLayerFilter = btn.getAttribute("data-layer");
                filterBrazilMarkers();
            };
        });
    }

    // B. Initialize Real World Location Simulator Map
    const containerWorld = document.getElementById("leaflet-map-world");
    if (containerWorld) {
        mapWorld = L.map("leaflet-map-world", {
            center: [20, 0],
            zoom: 2,
            minZoom: 1,
            maxZoom: 8
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapWorld);

        populateWorldMarkers();
        bindWorldSelector();
    }
}

function populateBrazilMarkers() {
    const rawMarkers = [
        { name: "Nordeste (Hub Eólico/Solar)", lat: -5.7944, lng: -36.5, layer: "renovavel", color: "#10b981", icon: "fa-sun", title: "Potencial Renovável Máximo", desc: "Vasto potencial de geração eólica e solar fotovoltaica no litoral e sertão. Região preferencial para PPAs limpos.", v1: 95, v2: 40, v3: 30, strat: "Aceleração de linhas de transmissão para exportar carga limpa." },
        { name: "Sudeste (Alta Demanda)", lat: -23.5505, lng: -46.6333, layer: "pressao", color: "#f59e0b", icon: "fa-bolt", title: "Pressão de Demanda Aguda", desc: "Concentração esmagadora de data centers tradicionais, nuvem e tráfego financeiro. Altíssima pressão sobre subestações.", v1: 40, v2: 95, v3: 70, strat: "Bloqueio de novas conexões sem armazenamento próprio via baterias." },
        { name: "Sul (Vantagem Climática)", lat: -30.0346, lng: -51.2177, layer: "planejamento", color: "#3b82f6", icon: "fa-server", title: "Planejamento e Frio", desc: "Temperaturas médias anuais favoráveis que permitem maximizar as horas de free cooling de circuito fechado.", v1: 65, v2: 60, v3: 40, strat: "Incentivo a polos modulares corporativos com foco em eficiência térmica." },
        { name: "Norte (Sensibilidade Ambiental)", lat: -3.1190, lng: -60.0217, layer: "risco", color: "#ef4444", icon: "fa-triangle-exclamation", title: "Risco Ambiental Crítico", desc: "Bioma amazônico com extrema fragilidade ecossistêmica. Complexidade severa para abertura de novas malhas e infraestrutura.", v1: 50, v2: 30, v3: 95, strat: "Implantação restrita de pequenos nós de edge computing de baixo impacto." },
        { name: "Centro-Oeste (Expansão Interior)", lat: -15.7975, lng: -47.8919, layer: "planejamento", color: "#00e5ff", icon: "fa-map", title: "Expansão e Logística", desc: "Eixo de crescimento com forte suprimento de biomassa e solar, mas que enfrenta barreiras longas de entroncamento de fibra.", v1: 75, v2: 55, v3: 50, strat: "Planejamento territorial integrado aos eixos ferroviários e energéticos." }
    ];

    rawMarkers.forEach(m => {
        // Create custom HTML icon
        const iconHtml = `<div class="custom-map-marker w-8 h-8 rounded-full flex items-center justify-center text-white text-xs border-2 border-black shadow-lg" style="background-color: ${m.color}">
            <i class="fa-solid ${m.icon}"></i>
        </div>`;

        const customIcon = L.divIcon({ html: iconHtml, className: "", iconSize: [32, 32], iconAnchor: [16, 16] });
        const marker = L.marker([m.lat, m.lng], { icon: customIcon }).addTo(mapBrazil);
        
        marker.layerCategory = m.layer;
        brazilMarkers.push(marker);

        // Bind informative tooltip
        marker.bindTooltip(`<strong>${m.name}</strong><br><span class="text-[10px] text-slate-300">${m.title}</span>`, { direction: "top" });

        // Bind click event to populate dynamic side panel
        marker.on("click", () => {
            document.getElementById("br-panel-welcome").classList.add("hidden");
            const content = document.getElementById("br-panel-content");
            content.classList.remove("hidden");

            document.getElementById("br-panel-icon").innerHTML = `<i class="fa-solid ${m.icon}" style="color: ${m.color}"></i>`;
            document.getElementById("br-panel-title").innerText = m.name;
            document.getElementById("br-panel-subtitle").innerText = m.title;
            document.getElementById("br-panel-desc").innerText = m.desc;

            // Animate internal bars
            document.getElementById("br-panel-val1").innerText = `${m.v1}%`;
            document.getElementById("br-panel-bar1").style.width = `${m.v1}%`;

            document.getElementById("br-panel-val2").innerText = `${m.v2}%`;
            document.getElementById("br-panel-bar2").style.width = `${m.v2}%`;

            document.getElementById("br-panel-val3").innerText = `${m.v3}%`;
            document.getElementById("br-panel-bar3").style.width = `${m.v3}%`;

            document.getElementById("br-panel-strategy").innerText = m.strat;
        });
    });
}

function filterBrazilMarkers() {
    brazilMarkers.forEach(m => {
        if (currentLayerFilter === "all" || m.layerCategory === currentLayerFilter) {
            if (!mapBrazil.hasLayer(m)) mapBrazil.addLayer(m);
        } else {
            if (mapBrazil.hasLayer(m)) mapBrazil.removeLayer(m);
        }
    });
}

function populateWorldMarkers() {
    const profiles = dashboardData.locationProfiles;
    
    Object.keys(profiles).forEach(locKey => {
        const p = profiles[locKey];
        const score = p.qualitativeScores.overallViability;
        
        let color = "#ef4444"; // red
        if (score >= 60) color = "#f59e0b"; // amber
        if (score >= 75) color = "#10b981"; // emerald

        const iconHtml = `<div class="custom-map-marker w-6 h-6 rounded-full flex items-center justify-center text-black font-bold font-mono text-[9px] border border-white" style="background-color: ${color}">
            ${score}
        </div>`;

        const customIcon = L.divIcon({ html: iconHtml, className: "", iconSize: [24, 24], iconAnchor: [12, 12] });
        const marker = L.marker(p.coordinates, { icon: customIcon }).addTo(mapWorld);

        marker.bindTooltip(`<strong>${locKey}</strong><br>Viabilidade: ${score}/100`, { direction: "top" });

        marker.on("click", () => {
            const select = document.getElementById("select-global-location");
            if (select) {
                select.value = locKey;
                select.dispatchEvent(new Event("change"));
            }
        });
    });
}

function bindWorldSelector() {
    const select = document.getElementById("select-global-location");
    if (!select) return;

    select.onchange = () => {
        const locKey = select.value;
        const p = dashboardData.locationProfiles[locKey];
        if (!p) return;

        // Center map smoothly on selected location
        if (mapWorld) mapWorld.flyTo(p.coordinates, 4, { duration: 1.5 });

        // Update profile texts
        document.getElementById("sim-loc-title").innerText = locKey;
        const scoreEl = document.getElementById("sim-loc-score");
        scoreEl.innerText = p.qualitativeScores.overallViability;
        
        let colorClass = "text-red-400";
        if (p.qualitativeScores.overallViability >= 60) colorClass = "text-amber-400";
        if (p.qualitativeScores.overallViability >= 75) colorClass = "text-emerald-400";
        scoreEl.className = `text-2xl font-bold font-mono ${colorClass}`;

        // Populate context lists
        const ctxtUl = document.getElementById("sim-loc-context");
        ctxtUl.innerHTML = p.realContext.map(txt => `<li>${txt}</li>`).join("");

        // Populate best model, cooling, risks
        document.getElementById("sim-loc-model").innerText = p.bestModel;
        document.getElementById("sim-loc-cooling").innerText = p.bestCooling;
        
        // Use custom specific text properties
        document.getElementById("sim-loc-risks").innerText = p.mainRisksText || p.risks.join(", ") + ".";
        document.getElementById("sim-loc-improvements").innerText = p.recommendationsText || "Fomentar transparência e PUE auditável localmente.";

        // Update Radar chart
        renderSimulatorProfileRadar(locKey);

        // Update synthetic logistics analyzer inputs automatically to match location
        const logRegSelect = document.getElementById("log-calc-region");
        if (logRegSelect) {
            logRegSelect.value = locKey;
            logRegSelect.dispatchEvent(new Event("change"));
        }
    };

    // Trigger initial change
    select.dispatchEvent(new Event("change"));
}

/* ==========================================================================
   7. DYNAMIC ENGINES (SCENARIO, SUBSEA CALCULATOR, LOGISTICS, RISK ENGINE)
   ========================================================================== */

// A. Brazil 2035 Scenario Simulator
function initScenarioSelector() {
    const inputs = document.querySelectorAll("input[name='pde-scenario']");
    if (inputs.length === 0) return;

    const updateScenario = (val) => {
        const sc = dashboardData.brazilPDE2035.scenarios[val];
        
        // Update pressure meter and labels
        document.getElementById("scenario-gw-load").innerText = `${sc.avgGw} GW médios`;
        document.getElementById("scenario-pressure-pct").innerText = `${sc.pressure}%`;
        document.getElementById("scenario-pressure-bar").style.width = `${sc.pressure}%`;
        document.getElementById("scenario-recommendation").innerText = sc.rec;

        const badge = document.getElementById("scenario-risk-badge");
        if (sc.pressure > 85) {
            badge.innerText = "Risco Crítico";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-red-950 text-red-300 border border-red-800 animate-pulse";
        } else if (sc.pressure > 70) {
            badge.innerText = "Risco Alto";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-800";
        } else {
            badge.innerText = "Risco Moderado";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800";
        }

        // Highlight active radio card layout
        document.querySelectorAll(".scenario-label").forEach(lbl => lbl.classList.remove("scenario-active", "border-cyan-500", "border-2", "bg-cyan-950/40"));
        const checkedInput = document.querySelector(`input[name='pde-scenario'][value='${val}']`);
        if (checkedInput) {
            checkedInput.closest(".scenario-label").classList.add("scenario-active", "border-cyan-500", "border-2", "bg-cyan-950/40");
        }
    };

    inputs.forEach(inp => {
        inp.onchange = () => updateScenario(inp.value);
    });

    // Run initial
    updateScenario("reference");
}

// B. Underwater Feasibility Calculator (Module 21)
function initSubseaCalculator() {
    const selects = [
        document.getElementById("sub-calc-location"),
        document.getElementById("sub-calc-energy"),
        document.getElementById("sub-calc-maint"),
        document.getElementById("sub-calc-env"),
        document.getElementById("sub-calc-fiber"),
        document.getElementById("sub-calc-scale")
    ];

    const calculate = () => {
        // Sum weights and multiply to normalize roughly 0-100
        let sum = 0;
        selects.forEach(s => { if(s) sum += +s.value; });
        
        // Maximum possible sum is 10+10+8+9+10+9 = 56
        const score = Math.round((sum / 56) * 100);
        
        const scoreEl = document.getElementById("sub-result-score");
        if (scoreEl) scoreEl.innerText = score;

        const badge = document.getElementById("sub-result-badge");
        const usecase = document.getElementById("sub-result-usecase");
        const obstacles = document.getElementById("sub-result-obstacles");
        const impr = document.getElementById("sub-result-improvements");
        const dec = document.getElementById("sub-result-decision");

        if (!badge) return;

        if (score >= 75) {
            badge.innerText = "Viabilidade Alta";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold";
            usecase.innerText = "Piloto modular eólico offshore associado.";
            obstacles.innerText = "Custo inicial de içamento marítimo.";
            impr.innerText = "Casulo auto-limpante de titânio.";
            dec.innerText = "RECOMENDADO PARA PILOTO AVANÇADO";
            dec.className = "font-bold text-emerald-400 underline";
        } else if (score >= 50) {
            badge.innerText = "Viabilidade Média / Restrita";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-800 font-bold";
            usecase.innerText = "Pesquisa acadêmica ou militar de segurança.";
            obstacles.innerText = "Manutenção reativa muito demorada.";
            impr.innerText = "Sistemas duplos redundantes internos.";
            dec.innerText = "APENAS PARA ESTUDOS EXPERIMENTAIS";
            dec.className = "font-bold text-amber-400 underline";
        } else {
            badge.innerText = "Risco Crítico / Inviável";
            badge.className = "px-2 py-0.5 rounded text-[10px] font-mono bg-red-950 text-red-300 border border-red-800 font-bold";
            usecase.innerText = "Nenhum caso prático viável atual.";
            obstacles.innerText = "Biofouling agressivo e desconexão de rede.";
            impr.innerText = "Necessita reengenharia completa.";
            dec.innerText = "NÃO RECOMENDADO ATUALMENTE";
            dec.className = "font-bold text-red-400 underline";
        }
    };

    selects.forEach(s => { if(s) s.onchange = calculate; });
    calculate();
}

// C. Economy, Logistics and Real Difficulty Analyzer (Module 23)
function initLogisticsAnalyzer() {
    const selModel = document.getElementById("log-calc-model");
    const selCooling = document.getElementById("log-calc-cooling");
    const selRegion = document.getElementById("log-calc-region");

    const analyze = () => {
        if (!selModel || !selCooling || !selRegion) return;

        const model = selModel.value;
        const cooling = selCooling.value;
        const region = selRegion.value;

        // Base qualitative points logic
        let score = 70;
        let costStr = "Médio";
        let techStr = "Média";
        let logStr = "Média";
        let envStr = "Moderado";
        let matStr = "Maduro";
        let recStr = "Recomendado com restrições";

        // Penalties and boosts based on combinations
        if (model === "espacial/orbital") {
            score = 15; costStr = "Extremo"; techStr = "Crítica/Extrema"; logStr = "Crítica/Extrema"; envStr = "Baixo (Na Terra)"; matStr = "Ficção/Longo Prazo"; recStr = "Não recomendado para uso real atual";
        } else if (model === "submerso") {
            score = 45; costStr = "Muito Alto"; techStr = "Alta"; logStr = "Crítica/Extrema"; envStr = "Alto (Marinho)"; matStr = "Experimental"; recStr = "Apenas para teste/piloto";
        } else if (model === "urbano tradicional") {
            score = 65; costStr = "Alto"; techStr = "Baixa"; logStr = "Baixa"; envStr = "Alto (Rede Local)"; matStr = "Dominante"; recStr = "Recomendado apenas c/ PPA";
        } else if (model === "perto de energia renovável") {
            score = 85; costStr = "Médio"; techStr = "Média"; logStr = "Média"; envStr = "Baixo"; matStr = "Crescente"; recStr = "Altamente Recomendado";
        }

        // Adjust based on cooling
        if (cooling === "nitrogênio/criogênico") {
            score -= 30; costStr = "Extremo"; techStr = "Crítica/Extrema"; matStr = "Experimental"; recStr = "Não recomendado para uso real atual";
        } else if (cooling === "imersão") {
            score -= 10; costStr = "Alto"; techStr = "Alta";
        } else if (cooling === "líquido direto ao chip") {
            score += 5; // highly efficient standard
        }

        // Region adjustments
        if (region === "Irlanda" || region === "Regiões com restrição hídrica") {
            score -= 15; envStr = "Crítico";
            if (cooling === "ar" || cooling === "água do mar") recStr = "Não recomendado para uso real atual";
        }

        // Clamp score
        score = Math.max(0, Math.min(100, score));

        // Display updates
        document.getElementById("log-out-score").innerText = score;
        document.getElementById("log-out-cost").innerText = costStr;
        document.getElementById("log-out-tech").innerText = techStr;
        document.getElementById("log-out-log").innerText = logStr;
        document.getElementById("log-out-env").innerText = envStr;
        document.getElementById("log-out-mat").innerText = matStr;
        document.getElementById("log-out-rec").innerText = recStr;

        // Apply colors dynamically
        const elRec = document.getElementById("log-out-rec");
        if (recStr.includes("Não recomendado")) {
            elRec.className = "text-red-400 font-mono uppercase tracking-wider text-[11px] font-bold";
        } else if (recStr.includes("Apenas") || recStr.includes("restrições")) {
            elRec.className = "text-amber-400 font-mono uppercase tracking-wider text-[11px] font-bold";
        } else {
            elRec.className = "text-emerald-400 font-mono uppercase tracking-wider text-[11px] font-bold";
        }
    };

    if(selModel) selModel.onchange = analyze;
    if(selCooling) selCooling.onchange = analyze;
    if(selRegion) selRegion.onchange = analyze;
    analyze();
}

// D. Interactive Risk Engine (Module 25)
function initRiskEngine() {
    const selects = [
        document.getElementById("risk-in-energy"),
        document.getElementById("risk-in-servers"),
        document.getElementById("risk-in-cooling"),
        document.getElementById("risk-in-transp"),
        document.getElementById("risk-in-loc"),
        document.getElementById("risk-in-mon"),
        document.getElementById("risk-in-heat")
    ];

    const calculateRisk = () => {
        let sum = 0;
        selects.forEach(s => { if(s) sum += +s.value; });

        // Sum goes up to 20+15+15+15+10+15+10 = 100 exactly!
        // Wait, let's treat the sum as the sustainability score, so risk is inverted, OR the prompt says:
        // Output: score 0-100, circular gauge, risk level. Risk levels: 0-20: Crítico, 21-40: Alto, 41-60: Moderado, 61-80: Controlado, 81-100: Sustentável.
        // So higher score means more sustainable / lower risk. Let's map sum directly to the gauge score!
        const score = sum;
        
        document.getElementById("risk-gauge-val").innerText = score;

        // Update SVG path stroke-dasharray (length is approx 100 based on radius 15.9155 -> circumference = 100)
        const path = document.getElementById("risk-gauge-path");
        if (path) {
            path.setAttribute("stroke-dasharray", `${score}, 100`);
            let pathColor = "#ef4444"; // red
            if (score > 40) pathColor = "#f59e0b"; // amber
            if (score > 60) pathColor = "#06b6d4"; // cyan
            if (score > 80) pathColor = "#10b981"; // emerald
            path.style.color = pathColor;
        }

        const badge = document.getElementById("risk-lvl-badge");
        const diag = document.getElementById("risk-diag-txt");
        const weakest = document.getElementById("risk-weakest");
        const action = document.getElementById("risk-action");

        if (!badge) return;

        // Update levels
        if (score <= 20) {
            badge.innerText = "Risco Crítico (0-20)"; badge.className = "px-2.5 py-1 rounded text-xs font-mono font-bold bg-red-950 text-red-300 border border-red-800 block";
            diag.innerText = "Infraestrutura com alto impacto emissor, ineficiente e vulnerável a sanções regulatórias severas.";
        } else if (score <= 40) {
            badge.innerText = "Risco Alto (21-40)"; badge.className = "px-2.5 py-1 rounded text-xs font-mono font-bold bg-amber-950 text-amber-300 border border-amber-800 block";
            diag.innerText = "Operação dependente de matriz fóssil ou sem gestão térmica e territorial adequadas.";
        } else if (score <= 60) {
            badge.innerText = "Risco Moderado (41-60)"; badge.className = "px-2.5 py-1 rounded text-xs font-mono font-bold bg-yellow-950 text-yellow-300 border border-yellow-800 block";
            diag.innerText = "Padrão de mercado atual. Requer PPAs dedicados ou aprimoramento de refrigeração líquida.";
        } else if (score <= 80) {
            badge.innerText = "Risco Controlado (61-80)"; badge.className = "px-2.5 py-1 rounded text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 block";
            diag.innerText = "Nível avançado de mitigação. Boa blindagem contra variações tarifárias e estresse hídrico.";
        } else {
            badge.innerText = "Sustentável (81-100)"; badge.className = "px-2.5 py-1 rounded text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 block";
            diag.innerText = "Padrão Ouro de Sustentabilidade. Emissões net-zero com economia circular ativa.";
        }

        // Dynamically locate the weakest input selected
        let lowestVal = 999;
        let lowestLabel = "";
        let recAction = "";

        selects.forEach(s => {
            if (s && +s.value < lowestVal) {
                lowestVal = +s.value;
                const parentLabel = s.previousElementSibling ? s.previousElementSibling.innerText : "Fator Operacional";
                lowestLabel = parentLabel.replace(/^\d+\.\s*/, ''); // strip leading number
                
                // Formulate smart recommended action based on input ID
                if (s.id.includes("energy")) recAction = "Firmar PPA de longo prazo com usina eólica/solar.";
                else if (s.id.includes("servers")) recAction = "Substituir hardware legado por racks acelerados com gestão de clock.";
                else if (s.id.includes("cooling")) recAction = "Migrar para refrigeração líquida direta (DLC) nas GPUs críticas.";
                else if (s.id.includes("transp")) recAction = "Implementar dashboard público de PUE/WUE por hora.";
                else if (s.id.includes("loc")) recAction = "Conduzir estudo exaustivo de capacidade de subestação local.";
                else if (s.id.includes("mon")) recAction = "Instalar sensores IoT e telemetria preditiva com IA.";
                else if (s.id.includes("heat")) recAction = "Conectar exaustores a trocadores industriais de calor.";
            }
        });

        weakest.innerText = lowestLabel;
        action.innerText = recAction;
    };

    selects.forEach(s => { if(s) s.onchange = calculateRisk; });
    calculateRisk();
}

/* ==========================================================================
   8. INTERACTIVE SOLUTIONS BOARD
   ========================================================================== */
function initSolutionsBoard(filterImpact) {
    const container = document.getElementById("solution-cards-container");
    if (!container) return;
    container.innerHTML = "";

    const array = dashboardData.solutionsBoard;
    const filtered = array.filter(sol => {
        if (filterImpact === "all") return true;
        return sol.impact === filterImpact;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="p-4 text-center text-slate-500 col-span-full font-mono text-xs">Nenhuma solução categorizada neste filtro.</div>`;
        return;
    }

    filtered.forEach(sol => {
        const card = document.createElement("div");
        card.className = "p-4 rounded-xl bg-[#050814] border border-slate-800 flex flex-col justify-between hover:border-yellow-300/40 transition-all";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-center mb-2">
                    <span class="px-2 py-0.5 rounded bg-yellow-950/80 text-yellow-300 font-mono text-[9px] font-bold border border-yellow-800/60 uppercase">${sol.impact}</span>
                    <span class="text-[10px] text-slate-500 font-mono">Adoção: ${sol.speed}</span>
                </div>
                <h4 class="text-sm font-bold text-white font-rajdhani mb-1.5 flex items-center gap-1.5">
                    <i class="fa-solid fa-circle-check text-emerald-400 text-xs"></i> ${sol.title}
                </h4>
                <p class="text-xs text-slate-300 leading-tight mb-3"><strong>Resultado Esperado:</strong> ${sol.result}</p>
            </div>
            <div class="pt-2 border-t border-slate-800 text-[10px] grid grid-cols-3 gap-1 bg-slate-900/60 p-2 rounded font-mono">
                <div><span class="text-slate-500 block text-[9px]">Custo:</span><span class="text-amber-400 font-bold">${sol.cost}</span></div>
                <div><span class="text-slate-500 block text-[9px]">Dificuldade:</span><span class="text-cyan-400 font-bold">${sol.diff}</span></div>
                <div><span class="text-slate-500 block text-[9px]">Responsável:</span><span class="text-slate-300 truncate block">${sol.resp}</span></div>
            </div>
        `;
        container.appendChild(card);
    });

    // Bind filters
    const btns = document.querySelectorAll(".btn-sol-filter");
    btns.forEach(btn => {
        btn.onclick = () => {
            btns.forEach(b => b.classList.remove("filter-active", "bg-cyan-950", "text-cyan-300", "border-cyan-500"));
            btn.classList.add("filter-active", "bg-cyan-950", "text-cyan-300", "border-cyan-500");
            const tag = btn.getAttribute("data-filter");
            initSolutionsBoard(tag);
        };
    });
}

/* ==========================================================================
   9. GREEN ACTION PLAN GENERATOR (MODULE 26)
   ========================================================================== */
function initGreenPlanGenerator() {
    const btnGen = document.getElementById("btn-generate-plan");
    const btnCopy = document.getElementById("btn-copy-plan");
    const btnDl = document.getElementById("btn-dl-plan");
    const outputCont = document.getElementById("green-plan-output");

    if (!btnGen || !outputCont) return;

    // Database of complete compiled phases based on potential problems
    const generatePhases = () => {
        const checkboxes = document.querySelectorAll("#green-problems-list input[type='checkbox']:checked");
        const checkedValues = Array.from(checkboxes).map(c => c.value);

        if (checkedValues.length === 0) {
            outputCont.innerHTML = `<div class="p-4 rounded bg-amber-950/40 text-amber-300 text-xs font-mono">Selecione ao menos uma deficiência no painel à esquerda para compilar as fases do plano.</div>`;
            return;
        }

        // Construct 8 professional consecutive phases tailored to the checks
        const phases = [
            {
                phaseNum: "Fase 1: Diagnóstico e Auditoria Inicial",
                obj: "Mapear a linha de base energética exata e identificar pontos quentes de ineficiência.",
                action: checkedValues.includes("Falta de monitoramento") ? "Instalar analisadores de rede e sensores térmicos por rack em tempo real." : "Consolidar faturas brutas de energia e cruzar com telemetria horária existente.",
                resp: "Auditor Chefe de Energia",
                result: "Matriz clara de PUE bruto com precisão de 99%.",
                prio: "Prioridade Máxima"
            },
            {
                phaseNum: "Fase 2: Eficiência Energética de Hardware",
                obj: "Maximizar o rendimento computacional por cada watt injetado no cluster.",
                action: checkedValues.includes("Servidores antigos") ? "Aposentar imediatamente racks legados e migrar para arquitetura acelerada com quantização." : "Ativar modos de suspensão e underclocking automatizado fora dos picos de inferência.",
                resp: "Arquiteto de Infraestrutura IA",
                result: "Redução de até 25% no consumo elétrico passivo em ociosidade.",
                prio: "Prioridade Alta"
            },
            {
                phaseNum: "Fase 3: Transição para Energia Limpa",
                obj: "Zerar as emissões indiretas brutas decorrentes do consumo da rede mista.",
                action: checkedValues.includes("Sem energia renovável") ? "Migrar a contratação para o Mercado Livre (ACL) firmando PPA de I-RECs eólicos/solares." : "Auditar e recertificar anualmente os lastros de energia limpa com blockchain.",
                resp: "Especialista em Mercado de Energia",
                result: "Emissões de Escopo 2 categoricamente reduzidas a zero.",
                prio: "Prioridade Máxima"
            },
            {
                phaseNum: "Fase 4: Modernização do Resfriamento",
                obj: "Eliminar o desperdício termodinâmico associado a chillers e ar condicionado de precisão.",
                action: checkedValues.includes("Resfriamento ineficiente") ? "Implantar anéis de resfriamento líquido direto ao chip (DLC) de circuito fechado." : "Maximizar a abertura de dampers para free cooling nas madrugadas frias.",
                resp: "Engenheiro de Refrigeração",
                result: "Queda drástica do PUE para patamares entre 1.15 e 1.20.",
                prio: "Prioridade Alta"
            },
            {
                phaseNum: "Fase 5: Monitoramento Contínuo e IoT",
                obj: "Garantir a permanência da eficiência obtida através de telemetria preditiva.",
                action: "Ativar algoritmo de IA local para prever e dissipar bolsões de calor antes que exijam ativação de compressores.",
                resp: "Cientista de Dados de Telemetria",
                result: "Prevenção absoluta de falhas térmicas e redução de sobrecargas pontuais.",
                prio: "Prioridade Média"
            },
            {
                phaseNum: "Fase 6: Transparência e Governança",
                obj: "Estabelecer rastreabilidade pública das métricas de sustentabilidade.",
                action: checkedValues.includes("Falta de transparência") ? "Publicar relatórios de sustentabilidade auditados baseados no protocolo GHG." : "Manter painel atualizado com consumo de água e energia aberto ao escrutínio público.",
                resp: "Diretor de Governança ESG",
                result: "Mitigação completa de riscos de imagem corporativa e multas regulatórias.",
                prio: "Prioridade Alta"
            },
            {
                phaseNum: "Fase 7: Planejamento Territorial e Expansão",
                obj: "Blindar o crescimento explosivo da IA contra apagões ou bloqueios de subestações.",
                action: checkedValues.includes("Crescimento rápido da demanda") ? "Descentralizar o treinamento massivo para data centers do interior próximos a usinas limpas." : "Projetar novos módulos com fundação elevada e circuitos fechados de água.",
                resp: "Estrategista de Expansão Global",
                result: "Garantia de escalabilidade ininterrupta pelos próximos 10 anos.",
                prio: "Prioridade Média"
            },
            {
                phaseNum: "Fase 8: Revisão Contínua e Inovação Circular",
                obj: "Fechar o ciclo de perdas térmicas gerando valor comunitário ou industrial.",
                action: checkedValues.includes("Alto desperdício energético") ? "Instalar permutadores de calor para exportar água a 60°C para redes distritais." : "Revisar anualmente o plano adotando painéis solares complementares no telhado.",
                resp: "Comitê Executivo de Sustentabilidade",
                result: "Transformação do data center de consumidor líquido a polo de economia circular.",
                prio: "Prioridade Contínua"
            }
        ];

        outputCont.innerHTML = "";
        phases.forEach(ph => {
            let prioBg = "bg-slate-800 text-slate-300";
            if (ph.prio.includes("Máxima")) prioBg = "bg-red-950 text-red-300 border border-red-800";
            if (ph.prio.includes("Alta")) prioBg = "bg-amber-950 text-amber-300 border border-amber-800";

            const div = document.createElement("div");
            div.className = "p-3 rounded-lg bg-[#050814] border border-slate-800 space-y-1.5 text-xs font-sans";
            div.innerHTML = `
                <div class="flex justify-between items-center border-b border-slate-800/80 pb-1 mb-1">
                    <span class="font-bold font-orbitron text-cyan-400 uppercase text-[11px]">${ph.phaseNum}</span>
                    <span class="px-2 py-0.5 rounded text-[9px] font-mono font-bold ${prioBg}">${ph.prio}</span>
                </div>
                <div><strong class="text-slate-400 font-rajdhani uppercase text-[10px]">Objetivo:</strong> <span class="text-slate-200">${ph.obj}</span></div>
                <div><strong class="text-emerald-400 font-rajdhani uppercase text-[10px]">Ação Prática:</strong> <span class="text-white font-medium">${ph.action}</span></div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-900 text-[11px] text-slate-400">
                    <div><strong class="text-slate-500 font-mono text-[9px]">Responsável:</strong> ${ph.resp}</div>
                    <div><strong class="text-slate-500 font-mono text-[9px]">Resultado:</strong> <span class="text-cyan-300">${ph.result}</span></div>
                </div>
            `;
            outputCont.appendChild(div);
        });
    };

    btnGen.onclick = generatePhases;
    // Trigger automatically on load
    generatePhases();

    // Bind Copy Plan Functionality
    if (btnCopy) {
        btnCopy.onclick = () => {
            const textBlocks = [];
            document.querySelectorAll("#green-plan-output > div").forEach(div => {
                textBlocks.push(div.innerText);
            });
            const fullText = "PLANO VERDE DE AÇÃO ESTRATÉGICA — ECODATA IA GLOBAL\n\n" + textBlocks.join("\n\n----------------------------------------\n\n");
            
            navigator.clipboard.writeText(fullText).then(() => {
                const orig = btnCopy.innerHTML;
                btnCopy.innerHTML = `<i class="fa-solid fa-check text-emerald-400"></i> Copiado!`;
                setTimeout(() => { btnCopy.innerHTML = orig; }, 2000);
            }).catch(() => {
                alert("Não foi possível copiar automaticamente. Selecione o texto e copie.");
            });
        };
    }

    // Bind Download TXT Functionality
    if (btnDl) {
        btnDl.onclick = () => {
            const textBlocks = [];
            document.querySelectorAll("#green-plan-output > div").forEach(div => {
                textBlocks.push(div.innerText);
            });
            const fullText = "PLANO VERDE DE AÇÃO ESTRATÉGICA — ECODATA IA GLOBAL\nGerado automaticamente pelo Energy Command Center\n\n" + textBlocks.join("\n\n----------------------------------------\n\n");
            
            const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Plano_Verde_EcoData_IA.txt";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        };
    }
}

/* ==========================================================================
   10. POPULATE EXPANDABLE SOURCES (SECTION 18)
   ========================================================================== */
function populateSourcesGrid() {
    const cont = document.getElementById("sources-container");
    if (!cont) return;
    cont.innerHTML = "";

    dashboardData.sourcesList.forEach(src => {
        const card = document.createElement("div");
        card.className = "p-3 rounded-lg bg-[#091026] border border-slate-800 text-xs font-sans flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-1">
                    <strong class="text-white font-rajdhani tracking-wide text-sm block">${src.name}</strong>
                    <span class="px-2 py-0.5 rounded text-[9px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold">${src.reliability}</span>
                </div>
                <span class="text-[10px] text-slate-500 font-mono block mb-2">Categoria: ${src.type}</span>
                <p class="text-slate-300 text-[11px] leading-tight mb-2"><strong>Dados extraídos:</strong> ${src.dataUsed}</p>
            </div>
            <div class="pt-2 border-t border-slate-800/80 text-right">
                ${src.link !== "#" ? `<a href="${src.link}" target="_blank" rel="noopener noreferrer" class="text-[10px] text-cyan-400 hover:underline font-mono">Ver documento oficial <i class="fa-solid fa-external-link-alt ml-0.5"></i></a>` : `<span class="text-[10px] text-slate-500 font-mono">Indexado no Relatório Consolidado</span>`}
            </div>
        `;
        cont.appendChild(card);
    });
}
document.addEventListener("DOMContentLoaded", populateSourcesGrid);

/* ==========================================================================
   11. MICROINTERACTIONS & RESPONSIVE MENU
   ========================================================================== */
function bindMicrointeractions() {
    // Mobile navigation toggle
    const btnToggle = document.getElementById("btn-menu-toggle");
    const sidebar = document.getElementById("sidebar");

    if (btnToggle && sidebar) {
        btnToggle.onclick = () => {
            sidebar.classList.toggle("-translate-x-full");
            // Change icon
            const icon = btnToggle.querySelector("i");
            if (sidebar.classList.contains("-translate-x-full")) {
                icon.className = "fa-solid fa-bars text-lg";
            } else {
                icon.className = "fa-solid fa-xmark text-lg";
            }
        };

        // Close sidebar when an item is clicked on mobile
        const navLinks = sidebar.querySelectorAll("a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                if (window.innerWidth < 1024) {
                    sidebar.classList.add("-translate-x-full");
                    btnToggle.querySelector("i").className = "fa-solid fa-bars text-lg";
                }
            });
        });
    }

    // ScrollSpy microinteraction to highlight active sidebar nav links
    const sections = document.querySelectorAll(".dashboard-section");
    const navLinks = document.querySelectorAll("#sidebar nav a");

    const handleScroll = () => {
        let currentId = "";
        sections.forEach(sec => {
            const top = window.scrollY;
            const offset = sec.offsetTop - 150;
            const height = sec.offsetHeight;

            if (top >= offset && top < offset + height) {
                currentId = sec.getAttribute("id");
            }
        });

        if (currentId) {
            navLinks.forEach(link => {
                link.classList.remove("active-nav", "bg-cyan-950", "text-cyan-300");
                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active-nav", "bg-cyan-950", "text-cyan-300");
                }
            });
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
}
