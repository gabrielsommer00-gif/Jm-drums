import type { Product, SmartCatalogAnalysis } from '@/src/types/domain';

export interface StagedPhotoSpec {
  url: string;
  componentTag: string;
  visualNotes: string;
  isPrimary: boolean;
  resolutionLabel: string;
}

export interface StagedSmartCatalogDraft {
  stagedKey: string;
  suggestedProductId: string;
  suggestedBrandId: string;
  suggestedCategoryId: string;
  technicalSheet: string;
  photos: StagedPhotoSpec[];
  analysis: SmartCatalogAnalysis;
}

export const PENDING_GOPE_VINTAGE_STAGE: StagedSmartCatalogDraft = {
  stagedKey: 'gope-vintage-estilo-ludwig-1970s',
  suggestedProductId: 'prod-gope-vintage-estilo-ludwig',
  suggestedBrandId: 'brand-gope',
  suggestedCategoryId: 'cat-bateria-acustica-vintage',
  technicalSheet: `IDENTIFICAÇÃO
- Marca: Gope
- Modelo: Bateria Gope customizada para o estilo Ludwig
- Período: Década de 1970
- Categoria: Bateria acústica vintage
- Subcategoria: Bateria Acústica Vintage 4 Peças

CONSTRUÇÃO
- Madeira original com revestimento Grannistone original da época

CONFIGURAÇÃO E MEDIDAS
- Bumbo: 22" x 14"
- Caixa: 14" x 6,5"
- Tom: 13" x 7"
- Surdo: 16" x 16"

FERRAGENS E COMPONENTES
- Garras e presilhas: Modelo vintage
- Holder e suportes: Modelo vintage
- Canecas: Redondas
- Pés do bumbo: Articulação lateral estilo Ludwig
- Aros: Metal

ACABAMENTO
- Tipo: Celuloide
- Cor: Vermelho

ORIGINALIDADE E CONSERVAÇÃO
- Originalidade: Parcialmente original
- Conservação: Muito boa`,
  photos: [
    {
      url: '/assets/aistudio/Screenshot_20261203-191036_0193b69c.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Imagem principal (foto 1 de 10): vista frontal 3/4 completa da Bateria Gope vintage em celuloide vermelho no showroom JM Drums ABC, exibindo bumbo 22"x14" com pele de resposta customizada no estilo Ludwig, tom 13"x7", surdo 16"x16" e caixa metálica 14"x6,5".',
      isPrimary: true,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191043_8fb04987.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Foto 2 de 10: ângulo frontal direito destacando o bumbo 22"x14", suporte vintage do tom, surdo 16"x16" e pés do bumbo com articulação lateral estilo Ludwig.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191056_3ca5bcf8.png',
      componentTag: 'Caixa',
      visualNotes:
        'Foto 8 de 10: detalhe fechado da caixa 14"x6,5" com casco metálico cromado, badge original quadrado "Gope · Latin Percussion For The World · Brazilian", canecas vintage, aros de metal e automático.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191044_4b8a15fd.png',
      componentTag: 'Pele / Casco interno',
      visualNotes:
        'Foto 3 de 10: plano aproximado do tom 13"x7" evidenciando o revestimento interno Grannistone original da época, canecas vintage, holder modelo vintage e aros metálicos.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191058_78beab60.png',
      componentTag: 'Ferragens / Canoas / Aros',
      visualNotes:
        'Foto 9 de 10: aproximação das ferragens vintage, garras e presilhas do bumbo, holder em L modelo vintage e textura rajada do acabamento em celuloide vermelho.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191046_3caa8512.png',
      componentTag: 'Tons / Surdos',
      visualNotes:
        'Foto 4 de 10: vista superior do tom 13"x7" e surdo 16"x16" com visualização interna do acabamento Grannistone da época e caixa com placa JM DRUMS ABC.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191049_c45446ad.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Foto 5 de 10: vista panorâmica elevada exibindo a ergonomia das 4 peças, garras vintage e pés do bumbo articulados.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191053_4cf3a674.png',
      componentTag: 'Bumbo',
      visualNotes:
        'Foto 6 de 10: vista lateral direita enfatizando a profundidade clássica 22"x14" do bumbo, surdo 16"x16" e garras/presilhas vintage.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-191054_28034332.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Foto 7 de 10: vista superior frontal destacando o tom 13"x7", holder central no bumbo e posicionamento do conjunto no showroom.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
  ],
  analysis: {
    name: 'Gope Vintage — Bateria Customizada Estilo Ludwig (Celuloide Vermelho)',
    brandName: 'Gope',
    model: 'Bateria Gope customizada para o estilo Ludwig',
    manufacturingPeriod: 'Década de 1970',
    yearKnown: false,
    categoryName: 'Bateria acústica vintage',
    subcategory: 'Bateria Acústica Vintage 4 Peças',
    condition: 'Vintage',
    partZone: 'bumbo',
    shellMaterial: 'Madeira original com revestimento Grannistone original da época',
    componentMeasurements: [
      {
        component: 'Bumbo',
        diameter: '22"',
        depth: '14"',
        notes: 'Pés com articulação lateral estilo Ludwig, garras e presilhas modelo vintage',
      },
      {
        component: 'Caixa',
        diameter: '14"',
        depth: '6,5"',
        notes: 'Casco metálico cromado com badge original Gope Brazilian e aros de metal',
      },
      {
        component: 'Tom',
        diameter: '13"',
        depth: '7"',
        notes: 'Holder e suportes modelo vintage, revestimento interno Grannistone',
      },
      {
        component: 'Surdo',
        diameter: '16"',
        depth: '16"',
        notes: 'Surdo de chão com canecas redondas/vintage e aros de metal',
      },
    ],
    hardwareAndAccessories:
      'Garras e presilhas: Modelo vintage · Holder e suportes: Modelo vintage · Canecas: Redondas · Pés do bumbo: Articulação lateral estilo Ludwig · Aros: Metal.',
    finishAndColor: 'Celuloide',
    color: 'Vermelho',
    conservationState: 'Muito boa',
    originality:
      'Parcialmente original (cascos em madeira e revestimento Grannistone originais da década de 1970; customização estética para o estilo Ludwig).',
    importantNotes:
      'Instrumento de fabricação Gope (década de 1970) customizado esteticamente no estilo Ludwig — não se trata de fabricação Ludwig U.S.A.',
    usageMarks:
      'Conservação muito boa para a idade. Celuloide vermelho íntegro com brilho e marcas naturais de uso compatíveis com instrumento vintage da década de 1970.',
    isRareOrVintage: true,
    commercialDescription:
      'Bateria acústica vintage Gope da década de 1970, construída em madeira original com revestimento interno Grannistone original da época e acabamento externo em celuloide vermelho de forte personalidade visual. Em configuração clássica de 4 peças (bumbo 22" x 14", tom 13" x 7", surdo 16" x 16" e caixa 14" x 6,5"), recebeu customização estética inspirada no estilo Ludwig, mantendo a autenticidade estrutural e a sonoridade característica da fabricação Gope.',
    specsSummary:
      'Marca: Gope · Modelo: Bateria Gope customizada para o estilo Ludwig · Período: Década de 1970 · Categoria: Bateria acústica vintage · Construção: Madeira original com revestimento Grannistone original da época · Medidas: Bumbo 22" x 14", Caixa 14" x 6,5", Tom 13" x 7", Surdo 16" x 16" · Ferragens: Garras/presilhas e holder modelo vintage, canecas redondas, pés com articulação lateral estilo Ludwig, aros de metal · Acabamento: Celuloide Vermelho · Originalidade: Parcialmente original · Conservação: Muito boa.',
    suggestedStockQty: 1,
    imageAnalyses: [
      {
        index: 0,
        componentTag: 'Vista geral do kit',
        visualNotes:
          'Vista frontal 3/4 completa destacando celuloide vermelho, bumbo 22"x14", tom, surdo e caixa Gope (imagem principal).',
        recommendedPrimary: true,
      },
      {
        index: 1,
        componentTag: 'Vista geral do kit',
        visualNotes: 'Vista frontal direita com foco no bumbo, suporte do tom e surdo 16"x16".',
        recommendedPrimary: false,
      },
      {
        index: 2,
        componentTag: 'Caixa',
        visualNotes: 'Detalhe fechado da caixa metálica 14"x6,5" com badge Gope Brazilian.',
        recommendedPrimary: false,
      },
      {
        index: 3,
        componentTag: 'Pele / Casco interno',
        visualNotes: 'Detalhe do tom 13"x7" mostrando revestimento interno Grannistone de época.',
        recommendedPrimary: false,
      },
      {
        index: 4,
        componentTag: 'Ferragens / Canoas / Aros',
        visualNotes: 'Aproximação do holder vintage, canecas e pés laterais do bumbo.',
        recommendedPrimary: false,
      },
      {
        index: 5,
        componentTag: 'Tons / Surdos',
        visualNotes: 'Vista superior interna do tom 13"x7" e surdo 16"x16".',
        recommendedPrimary: false,
      },
      {
        index: 6,
        componentTag: 'Vista geral do kit',
        visualNotes: 'Vista panorâmica elevada do conjunto completo.',
        recommendedPrimary: false,
      },
      {
        index: 7,
        componentTag: 'Bumbo',
        visualNotes: 'Ângulo lateral direito mostrando profundidade 22"x14" do bumbo.',
        recommendedPrimary: false,
      },
      {
        index: 8,
        componentTag: 'Vista geral do kit',
        visualNotes: 'Vista superior frontal do kit montado no showroom.',
        recommendedPrimary: false,
      },
    ],
    missingFields: [
      {
        field: 'Preço de venda (R$)',
        reason:
          'Valor não informado pelo administrador; exibido como "Valor sob consulta" até preenchimento no painel administrativo.',
      },
    ],
    divergences: [],
    fieldProvenance: {
      name: {
        source: 'cruzado',
        note: 'Gope Vintage customizada no estilo Ludwig confirmada na ficha e nas fotos.',
      },
      brandName: {
        source: 'cruzado',
        note: 'Fabricação Gope informada na ficha e confirmada no badge original "GOPE BRAZILIAN" da caixa.',
      },
      model: {
        source: 'cruzado',
        note: 'Bateria Gope customizada para o estilo Ludwig (badges e pele de resposta).',
      },
      manufacturingPeriod: {
        source: 'ficha_tecnica',
        note: 'Informado pelo administrador: Década de 1970.',
      },
      categoryName: {
        source: 'ficha_tecnica',
        note: 'Bateria acústica vintage.',
      },
      shellMaterial: {
        source: 'cruzado',
        note: 'Madeira original com revestimento interno branco Grannistone visível nas fotos do tom e surdo.',
      },
      componentMeasurements: {
        source: 'ficha_tecnica',
        note: 'Medidas 22"x14", 14"x6,5", 13"x7" e 16"x16" informadas pelo administrador.',
      },
      hardwareAndAccessories: {
        source: 'cruzado',
        note: 'Garras, holder vintage, aros metálicos e pés laterais confirmados nas fotos.',
      },
      finishAndColor: {
        source: 'cruzado',
        note: 'Acabamento em celuloide vermelho confirmado nas fotografias.',
      },
      originality: {
        source: 'ficha_tecnica',
        note: 'Parcialmente original conforme informado pelo administrador.',
      },
      condition: {
        source: 'cruzado',
        note: 'Instrumento vintage em conservação muito boa.',
      },
      commercialDescription: {
        source: 'cruzado',
        note: 'Descrição curta preservando a autoria Gope e destacando o estilo Ludwig sem confusão de fabricação.',
      },
    },
  },
};

export const PENDING_PEARL_VISION_STAGE: StagedSmartCatalogDraft = {
  stagedKey: 'pearl-vision-azul-birch-2000s',
  suggestedProductId: 'prod-pearl-vision-azul-birch',
  suggestedBrandId: 'brand-pearl',
  suggestedCategoryId: 'cat-baterias-acusticas',
  technicalSheet: `IDENTIFICAÇÃO
- Marca: Pearl
- Modelo: Vision
- Período: Década de 2000
- Categoria: Baterias acústicas
- Subcategoria: Bateria Acústica 6 Peças
- Construção dos cascos: Birch (Bétula)
- Acabamento: Laqueado · Cor: Azul
- Originalidade: Bateria original, com exceção da caixa
- Conservação: Excelente

CONFIGURAÇÃO E MEDIDAS
- Bumbo: 22" x 18"
- Caixa: 14" x 5,5" (Pearl modelo EX incluída — não é a caixa original do conjunto Vision)
- Tom 1: 12" x 7"
- Tom 2: 13" x 8"
- Surdo 1: 14" x 14"
- Surdo 2: 16" x 16"

FERRAGENS E COMPONENTES
- Garras e presilhas originais de fábrica
- Holder e suportes originais Pearl
- Canecas originais de fábrica na cor preta
- Pés do bumbo retráteis
- Aros de metal Power Hoop Black

OBSERVAÇÕES IMPORTANTES
- A caixa que acompanha a bateria não é a original do conjunto.
- Caixa incluída: Pearl modelo EX, medida 14" x 5,5".`,
  photos: [
    {
      url: '/assets/aistudio/Screenshot_20261203-183654_e06ad2de.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Imagem principal: vista frontal ampla da Pearl Vision azul laqueado no showroom JM Drums ABC, exibindo bumbo 22"x18" com pés retráteis e pele de resposta Pearl, dois tons montados no holder original Pearl e os dois surdos de chão (14" e 16").',
      isPrimary: true,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261203-183656_652d69eb.png',
      componentTag: 'Tons / Surdos',
      visualNotes:
        'Vista superior em ângulo destacando os tons 12"x7" e 13"x8" com peles Evans, sistema de fixação original Pearl, canecas pretas, aros Power Hoop Black, surdos ao fundo e borda da caixa incluída (Pearl EX 14"x5,5") à direita.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
  ],
  analysis: {
    name: 'Pearl Vision — Bateria Acústica 6 Peças Azul Laqueado (Birch)',
    brandName: 'Pearl',
    model: 'Vision',
    manufacturingPeriod: 'Década de 2000',
    yearKnown: false,
    categoryName: 'Baterias acústicas',
    subcategory: 'Bateria Acústica 6 Peças',
    condition: 'Seminovo',
    partZone: 'bumbo',
    shellMaterial: 'Birch (Bétula)',
    componentMeasurements: [
      {
        component: 'Bumbo',
        diameter: '22"',
        depth: '18"',
        notes: 'Pés retráteis, garras e presilhas originais de fábrica',
      },
      {
        component: 'Caixa (Pearl EX incluída)',
        diameter: '14"',
        depth: '5,5"',
        notes: 'Pearl modelo EX — não é a caixa original do conjunto Vision',
      },
      {
        component: 'Tom 1',
        diameter: '12"',
        depth: '7"',
        notes: 'Holder e suportes originais Pearl, aros Power Hoop Black',
      },
      {
        component: 'Tom 2',
        diameter: '13"',
        depth: '8"',
        notes: 'Holder e suportes originais Pearl, aros Power Hoop Black',
      },
      {
        component: 'Surdo 1',
        diameter: '14"',
        depth: '14"',
        notes: 'Surdo de chão com pés originais e canecas pretas',
      },
      {
        component: 'Surdo 2',
        diameter: '16"',
        depth: '16"',
        notes: 'Surdo de chão com pés originais e canecas pretas',
      },
    ],
    hardwareAndAccessories:
      'Garras e presilhas originais de fábrica · Holder e suportes originais Pearl · Canecas originais de fábrica na cor preta · Pés do bumbo retráteis · Aros de metal Power Hoop Black.',
    finishAndColor: 'Laqueado Azul',
    color: 'Azul',
    conservationState: 'Excelente',
    originality:
      'Bateria original, com exceção da caixa. Caixa incluída: Pearl modelo EX, medida 14" x 5,5" (não é a componente original do conjunto Vision).',
    importantNotes:
      'A caixa que acompanha a bateria não é a original do conjunto. Caixa incluída: Pearl modelo EX, medida 14" x 5,5".',
    usageMarks:
      'Excelente estado de conservação. Cascos laqueados em azul e ferragens pretas íntegros nas fotografias; peles batedeiras Evans instaladas nos tons e surdos.',
    isRareOrVintage: false,
    commercialDescription:
      'Bateria acústica Pearl Vision da década de 2000 em configuração completa de 6 peças: bumbo 22" x 18", dois tons (12" x 7" e 13" x 8"), dois surdos de chão (14" x 14" e 16" x 16") e caixa 14" x 5,5". Construída com cascos em Birch (Bétula) e acabamento laqueado azul em excelente estado de conservação, entrega projeção definida, ataque articulado e presença equilibrada de graves. Conjunto original de fábrica com garras e presilhas originais, holder e suportes Pearl, canecas originais na cor preta, pés retráteis no bumbo e aros de metal Power Hoop Black. Transparência técnica: a caixa incluída é uma Pearl modelo EX (14" x 5,5"), não sendo a caixa original do conjunto Vision.',
    specsSummary:
      'Marca: Pearl · Modelo: Vision · Período: Década de 2000 · Cascos: Birch (Bétula) · Acabamento: Laqueado Azul · Medidas: Bumbo 22"x18", Caixa 14"x5,5" (Pearl EX), Tom 1 12"x7", Tom 2 13"x8", Surdo 1 14"x14", Surdo 2 16"x16" · Ferragens: Garras/presilhas originais, holder e suportes Pearl, canecas pretas originais, pés retráteis, aros Power Hoop Black · Originalidade: Bateria original, exceto caixa (Pearl EX 14"x5,5" incluída) · Conservação: Excelente.',
    suggestedStockQty: 1,
    imageAnalyses: [
      {
        index: 0,
        componentTag: 'Vista geral do kit',
        visualNotes:
          'Vista frontal 3/4 completa destacando bumbo, tons, dois surdos e acabamento laqueado azul (imagem principal).',
        recommendedPrimary: true,
      },
      {
        index: 1,
        componentTag: 'Tons / Surdos',
        visualNotes:
          'Vista superior detalhando tons montados no holder Pearl, canecas pretas, aros Power Hoop Black e borda da caixa à direita.',
        recommendedPrimary: false,
      },
    ],
    missingFields: [
      {
        field: 'Preço de venda (R$)',
        reason:
          'Valor não informado pelo administrador; exibido como "Valor sob consulta" até preenchimento no painel administrativo.',
      },
      {
        field: 'Preço promocional / Condições de pagamento',
        reason: 'Campos opcionais prontos para preenchimento administrativo.',
      },
    ],
    divergences: [
      {
        field: 'Caixa incluída no conjunto',
        sheetValue: 'Pearl EX 14" x 5,5" (não original do conjunto Vision)',
        visualObservation:
          'Na vista superior (foto 2), observa-se a borda direita de uma caixa com aro cromado, distinta dos aros pretos Power Hoop Black do restante do kit.',
        severity: 'media',
        note: 'Transparência preservada na ficha técnica: caixa incluída é uma Pearl modelo EX 14" x 5,5", não pertencente originalmente à série Vision.',
      },
    ],
    fieldProvenance: {
      name: {
        source: 'cruzado',
        note: 'Pearl Vision identificada nos badges dos cascos e confirmada na ficha técnica.',
      },
      brandName: {
        source: 'cruzado',
        note: 'Pearl informada na ficha e visível na pele frontal e ferragens.',
      },
      model: {
        source: 'cruzado',
        note: 'Badge "Pearl VISION" visível nos cascos de tom e surdo.',
      },
      manufacturingPeriod: {
        source: 'ficha_tecnica',
        note: 'Informado na ficha técnica: Década de 2000.',
      },
      categoryName: {
        source: 'ficha_tecnica',
        note: 'Categoria: Baterias acústicas.',
      },
      subcategory: {
        source: 'cruzado',
        note: 'Configuração 6 peças confirmada pelas medidas e imagens.',
      },
      shellMaterial: {
        source: 'ficha_tecnica',
        note: 'Birch (Bétula) informado na ficha técnica.',
      },
      componentMeasurements: {
        source: 'ficha_tecnica',
        note: 'Medidas 22x18, 14x5,5, 12x7, 13x8, 14x14 e 16x16 informadas pelo administrador.',
      },
      hardwareAndAccessories: {
        source: 'cruzado',
        note: 'Canecas pretas, holder Pearl, pés retráteis e aros Power Hoop Black confirmados visualmente e na ficha.',
      },
      finishAndColor: {
        source: 'cruzado',
        note: 'Acabamento laqueado azul confirmado visualmente nos cascos.',
      },
      originality: {
        source: 'ficha_tecnica',
        note: 'Declarada original de fábrica com exceção explícita da caixa Pearl modelo EX 14" x 5,5".',
      },
      condition: {
        source: 'cruzado',
        note: 'Excelente estado de conservação confirmado na ficha e nas fotos.',
      },
      usageMarks: {
        source: 'cruzado',
        note: 'Conservação excelente e peles Evans observadas nos tons/surdos.',
      },
      commercialDescription: {
        source: 'cruzado',
        note: 'Redigida com base exclusiva nas especificações técnicas documentadas e fotografias reais.',
      },
    },
  },
};

export const PENDING_ODERY_INROCK_STAGE: StagedSmartCatalogDraft = {
  stagedKey: 'odery-inrock-branco-2020s',
  suggestedProductId: 'prod-odery-inrock-branco',
  suggestedBrandId: 'brand-odery',
  suggestedCategoryId: 'cat-baterias-acusticas',
  technicalSheet: `IDENTIFICAÇÃO
- Marca: Odery
- Período: Década de 2020
- Categoria: Baterias acústicas
- Construção dos cascos: Basswood
- Acabamento: Revestimento especial branco
- Originalidade: Totalmente original
- Conservação: Excelente

CONFIGURAÇÃO E MEDIDAS
- Bumbo: 20" x 17"
- Caixa: 14" x 6"
- Tom 1: 10" x 7"
- Tom 2: 12" x 8"
- Surdo: 14" x 13"

FERRAGENS E COMPONENTES
- Garras e presilhas: Originais de fábrica
- Holder e suportes: Originais da marca
- Canecas: Redondas
- Pés do bumbo: Retráteis
- Aros: Metal`,
  photos: [
    {
      url: '/assets/aistudio/Screenshot_20261130-212209_709cbaf7.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Imagem principal (foto 4 de 5): vista frontal ampla da bateria completa montada no estúdio com bumbo Odery inRock, dois tons, surdo, caixa, máquina de chimbal e estante girafa.',
      isPrimary: true,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261130-212202_8e2bcbcf.png',
      componentTag: 'Vista geral do kit',
      visualNotes:
        'Foto 1 de 5: ângulo frontal 3/4 destacando a caixa na estante, pés retráteis do bumbo e pele de resposta preta Odery inRock com furo.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261130-212207_633cf3c8.png',
      componentTag: 'Pele / Casco interno',
      visualNotes:
        'Foto 3 de 5: vista superior dos tambores mostrando as peles batedeiras com marca RMV nos tons e surdo, tom holder duplo e badges inRock.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261130-212205_17216844.png',
      componentTag: 'Tons / Surdos',
      visualNotes:
        'Foto 2 de 5: vista lateral direita destacando bumbo, tons montados no holder duplo, surdo de chão e estante girafa.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
    {
      url: '/assets/aistudio/Screenshot_20261130-212211_9b56d52f.png',
      componentTag: 'Badge / Número de série',
      visualNotes:
        'Foto 5 de 5: plano fechado nos cascos com revestimento rajado branco, badge "inRock series", garras/presilhas do bumbo e formato angular das canecas.',
      isPrimary: false,
      resolutionLabel: '1080×2400px (Original)',
    },
  ],
  analysis: {
    name: 'Bateria Acústica Odery inRock 5 Peças — Revestimento Especial Branco',
    brandName: 'Odery',
    model: 'inRock Series',
    manufacturingPeriod: 'Década de 2020',
    yearKnown: false,
    categoryName: 'Baterias acústicas',
    subcategory: 'Bateria Acústica 5 Peças',
    condition: 'Seminovo',
    partZone: 'bumbo',
    shellMaterial: 'Basswood',
    componentMeasurements: [
      {
        component: 'Bumbo',
        diameter: '20"',
        depth: '17"',
        notes: 'Pés retráteis e pele de resposta Odery inRock preta com furo',
      },
      {
        component: 'Caixa',
        diameter: '14"',
        depth: '6"',
        notes: 'Mesmo revestimento especial branco rajado do kit',
      },
      {
        component: 'Tom 1',
        diameter: '10"',
        depth: '7"',
        notes: 'Montado em holder duplo original sobre o bumbo',
      },
      {
        component: 'Tom 2',
        diameter: '12"',
        depth: '8"',
        notes: 'Montado em holder duplo original sobre o bumbo',
      },
      {
        component: 'Surdo',
        diameter: '14"',
        depth: '13"',
        notes: 'Surdo de chão com pés',
      },
    ],
    hardwareAndAccessories:
      'Garras e presilhas: Originais de fábrica · Holder e suportes: Originais da marca · Canecas: Redondas (observação de divergência visual: nas fotografias em detalhe, as canecas nos cascos apresentam formato angular/trapezoidal, pendente de confirmação física) · Pés do bumbo: Retráteis · Aros: Metal (cromados nos tambores e acabamento preto no bumbo visível nas fotos).',
    finishAndColor: 'Revestimento especial branco',
    color: 'Branco',
    conservationState: 'Excelente',
    originality: 'Totalmente original',
    usageMarks:
      'Conservação: Excelente. Sem oxidações ou danos aparentes nas fotografias; peles batedeiras RMV montadas.',
    isRareOrVintage: false,
    commercialDescription:
      'Bateria acústica Odery linha inRock em configuração 5 peças (Bumbo 20"x17", Caixa 14"x6", Tom 1 10"x7", Tom 2 12"x8" e Surdo 14"x13"), com cascos em Basswood e acabamento em revestimento especial branco. Instrumento da década de 2020, totalmente original e em excelente estado de conservação, com garras, presilhas, holder e suportes originais da marca, pés do bumbo retráteis e aros de metal.',
    specsSummary:
      'Marca: Odery · Linha: inRock · Período: Década de 2020 · Cascos: Basswood · Bumbo 20"x17", Caixa 14"x6", Tom 1 10"x7", Tom 2 12"x8", Surdo 14"x13" · Garras e presilhas originais de fábrica · Holder e suportes originais da marca · Canecas: Redondas (divergência visual pendente de confirmação) · Pés do bumbo: Retráteis · Aros: Metal · Acabamento: Revestimento especial branco · Originalidade: Totalmente original · Conservação: Excelente.',
    suggestedStockQty: 1,
    imageAnalyses: [
      {
        index: 0,
        componentTag: 'Vista geral do kit',
        visualNotes:
          'Melhor vista frontal completa do kit montado (foto 4 de 5), recomendada como imagem principal.',
        recommendedPrimary: true,
      },
      {
        index: 1,
        componentTag: 'Vista geral do kit',
        visualNotes: 'Vista frontal 3/4 com caixa, bumbo e máquina de chimbal.',
        recommendedPrimary: false,
      },
      {
        index: 2,
        componentTag: 'Pele / Casco interno',
        visualNotes: 'Vista superior exibindo peles RMV nos tons/surdo e badges inRock.',
        recommendedPrimary: false,
      },
      {
        index: 3,
        componentTag: 'Tons / Surdos',
        visualNotes: 'Vista lateral direita com bumbo, tons, surdo e estante girafa.',
        recommendedPrimary: false,
      },
      {
        index: 4,
        componentTag: 'Badge / Número de série',
        visualNotes:
          'Detalhe fechado dos cascos, badge inRock series, garras do bumbo e formato das canecas.',
        recommendedPrimary: false,
      },
    ],
    missingFields: [
      {
        field: 'Preço de venda (R$)',
        reason:
          'Valor não informado na ficha técnica; o anúncio ficará como "Valor sob consulta" até definição administrativa.',
      },
      {
        field: 'Ano exato de fabricação',
        reason: 'Informada apenas a década ("Década de 2020").',
      },
    ],
    divergences: [
      {
        field: 'Canecas (canoas)',
        sheetValue: 'Redondas',
        visualObservation:
          'Nas fotografias em detalhe (foto 5 de 5 e foto 3 de 5), as canecas nos cascos apresentam formato angular/trapezoidal com cantos chanfrados (padrão Odery inRock), e não formato redondo.',
        severity: 'alta',
        note: 'Confirmar fisicamente e ajustar o texto para "Canecas angulares/trapezoidais" antes da publicação se necessário.',
      },
      {
        field: 'Aros (bumbo vs tambores)',
        sheetValue: 'Metal',
        visualObservation:
          'Caixa, tons e surdo possuem aros de metal cromado, enquanto o aro do bumbo nas fotos possui acabamento preto (confirmar se metal pintado ou madeira preta).',
        severity: 'media',
        note: 'Sinalizado para conferência administrativa antes da publicação.',
      },
    ],
    fieldProvenance: {
      name: {
        source: 'cruzado',
        note: 'Marca e acabamento da ficha cruzados com modelo inRock Series visível nas fotos.',
      },
      brandName: {
        source: 'cruzado',
        note: 'Odery informada na ficha e visível na pele frontal do bumbo.',
      },
      model: {
        source: 'inferido_foto',
        note: 'Identificado como "inRock series" nos badges dos tambores e pele frontal.',
      },
      manufacturingPeriod: {
        source: 'ficha_tecnica',
        note: 'Informado na ficha técnica: Década de 2020.',
      },
      categoryName: {
        source: 'ficha_tecnica',
        note: 'Informado na ficha técnica: Baterias acústicas.',
      },
      subcategory: {
        source: 'cruzado',
        note: 'Configuração de 5 peças confirmada na ficha e nas fotos.',
      },
      shellMaterial: {
        source: 'ficha_tecnica',
        note: 'Basswood informado na ficha técnica.',
      },
      componentMeasurements: {
        source: 'ficha_tecnica',
        note: 'Todas as medidas (20x17, 14x6, 10x7, 12x8, 14x13) fornecidas pelo administrador.',
      },
      hardwareAndAccessories: {
        source: 'cruzado',
        note: 'Dados da ficha cruzados com ferragens visíveis; divergência sinalizada em canecas.',
      },
      finishAndColor: {
        source: 'cruzado',
        note: 'Revestimento especial branco confirmado pelo padrão rajado branco nas fotos.',
      },
      originality: {
        source: 'ficha_tecnica',
        note: 'Declarada como totalmente original pelo administrador.',
      },
      condition: {
        source: 'cruzado',
        note: 'Conservação excelente informada na ficha; estado visual consistente nas fotos.',
      },
      usageMarks: {
        source: 'cruzado',
        note: 'Conservação excelente declarada; peles batedeiras RMV observadas nas fotos.',
      },
      commercialDescription: {
        source: 'cruzado',
        note: 'Redigida exclusivamente com base nos dados documentados e visíveis.',
      },
    },
  },
};

export const STAGED_CATALOG_PRODUCTS: StagedSmartCatalogDraft[] = [
  PENDING_GOPE_VINTAGE_STAGE,
  PENDING_PEARL_VISION_STAGE,
  PENDING_ODERY_INROCK_STAGE,
];

export function stagedDraftToCatalogProduct(stage: StagedSmartCatalogDraft): Product {
  const orderedPhotos = [...stage.photos].sort((a, b) =>
    a.isPrimary === b.isPrimary ? 0 : a.isPrimary ? -1 : 1,
  );
  return {
    id: stage.suggestedProductId,
    name: stage.analysis.name,
    brandId: stage.suggestedBrandId,
    brandName: stage.analysis.brandName,
    model: stage.analysis.model,
    categoryId: stage.suggestedCategoryId,
    categoryName: stage.analysis.categoryName,
    subcategory: stage.analysis.subcategory,
    condition: stage.analysis.condition,
    manufacturingPeriod: stage.analysis.manufacturingPeriod,
    yearKnown: stage.analysis.yearKnown,
    year: stage.analysis.year,
    shellMaterial: stage.analysis.shellMaterial,
    componentMeasurements: stage.analysis.componentMeasurements,
    hardwareAndAccessories: stage.analysis.hardwareAndAccessories,
    finishAndColor: stage.analysis.finishAndColor,
    color: stage.analysis.color,
    conservationState: stage.analysis.conservationState || 'Excelente',
    originality: stage.analysis.originality,
    importantNotes: stage.analysis.importantNotes,
    usageMarks: stage.analysis.usageMarks,
    isRareOrVintage: stage.analysis.isRareOrVintage,
    partZone: stage.analysis.partZone,
    description: stage.analysis.commercialDescription,
    specs: stage.analysis.specsSummary,
    price: 0,
    commercialStatus: 'Disponível',
    showPrice: false,
    stockQty: stage.analysis.suggestedStockQty || 1,
    available: true,
    publicationStatus: 'publicado',
    active: true,
    featured: true,
    isDemo: false,
    viewsCount: 0,
    imageUrls: orderedPhotos.map((p) => p.url),
    imageMetadata: orderedPhotos.map((p, idx) => ({
      url: p.url,
      componentTag: p.componentTag,
      visualNotes: p.visualNotes,
      isPrimary: idx === 0,
      sortOrder: idx,
    })),
    fieldProvenance: stage.analysis.fieldProvenance,
    createdAt: '2026-12-03T12:00:00Z',
    updatedAt: '2026-12-03T12:00:00Z',
    updatedBy: 'catalog-registry',
  };
}

export const REAL_SHOWROOM_PRODUCTS: Product[] = STAGED_CATALOG_PRODUCTS.map(
  stagedDraftToCatalogProduct,
);
