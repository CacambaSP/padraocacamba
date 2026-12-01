// api/precos.js — Endpoint limpo para agentes de IA, crawlers e integrações
// Retorna preços por zona e bairro em JSON estruturado
// URL: https://www.padraocacamba.com.br/api/precos

const SB_URL = process.env.SUPABASE_URL || 'https://ejfuqijtiberxsnvxdwm.supabase.co';
const SB_KEY = process.env.SUPABASE_KEY || 'sb_publishable_VvMIbjms3nf-YLh46wuPKA_6FaRpaxX';

// Último retrato dos preços e das páginas, escrito pela rotina de preços
// (scripts/atualizar-precos.mjs). Serve para dizer quais bairros têm página
// e como resposta de reserva se o Supabase falhar. Não editar à mão.
const RETRATO = /*bloco:precos-json*/{"bairros":[{"bairro":"Brooklin","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/brooklin"},{"bairro":"Campo Belo","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/campo-belo"},{"bairro":"Campo Limpo","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Capão Redondo","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Chácara Itaim","zona":"Zona Sul","preco_com_nf":570,"pagina":null},{"bairro":"Chácara Santana","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Cidade Dutra","zona":"Zona Sul","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/cidade-dutra"},{"bairro":"Cursino","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/cursino"},{"bairro":"Grajaú","zona":"Zona Sul","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/grajau"},{"bairro":"Ipiranga","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/ipiranga"},{"bairro":"Itaim Bibi","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/itaim-bibi"},{"bairro":"Jabaquara","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/jabaquara"},{"bairro":"Jardim Amália","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Ângela","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Atlântico","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Brasília","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Casablanca","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Comercial","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim das Flores","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Figueira Grande","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Guarujá","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Ipê","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Jussara","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Letícia","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Marajoara","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Mitsutani","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim São Bento","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim São José","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim São Luís","zona":"Zona Sul","preco_com_nf":570,"pagina":null},{"bairro":"Jardim Thomaz","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Umarizal","zona":"Zona Sul","preco_com_nf":570,"pagina":null},{"bairro":"Jardim União","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Vaz de Lima","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Jardim Vergueiro","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Moema","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/moema"},{"bairro":"Morro do Índio","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Morumbi","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/morumbi"},{"bairro":"Parelheiros","zona":"Zona Sul","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/parelheiros"},{"bairro":"Parque Munhoz","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Parque Novo Santo Amaro","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Parque Regina","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Pirajussara","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Santo Amaro","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/santo-amaro"},{"bairro":"Saúde","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/saude"},{"bairro":"Vila Andrade","zona":"Zona Sul","preco_com_nf":570,"pagina":null},{"bairro":"Vila Arriete","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Vila Calu","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Vila Dantas","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Vila das Belezas","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Vila Maracanã","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Vila Mariana","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-mariana"},{"bairro":"Vila Olímpia","zona":"Zona Sul","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-olimpia"},{"bairro":"Vila Prel","zona":"Zona Sul","preco_com_nf":650,"pagina":null},{"bairro":"Água Branca","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/agua-branca"},{"bairro":"Alto de Pinheiros","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/alto-de-pinheiros"},{"bairro":"Barra Funda","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/barra-funda"},{"bairro":"Butantã","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/butanta"},{"bairro":"Higienópolis","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/higienopolis"},{"bairro":"Jaguaré","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/jaguare"},{"bairro":"Jaraguá","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/jaragua"},{"bairro":"Lapa","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/lapa"},{"bairro":"Perdizes","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/perdizes"},{"bairro":"Perus","zona":"Zona Oeste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/perus"},{"bairro":"Pinheiros","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/pinheiros"},{"bairro":"Pirituba","zona":"Zona Oeste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/pirituba"},{"bairro":"Santa Cecília","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/santa-cecilia"},{"bairro":"Vila Leopoldina","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-leopoldina"},{"bairro":"Vila Madalena","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-madalena"},{"bairro":"Vila Sônia","zona":"Zona Oeste","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-sonia"},{"bairro":"Casa Verde","zona":"Zona Norte","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/casa-verde"},{"bairro":"Santana","zona":"Zona Norte","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/santana"},{"bairro":"Tucuruvi","zona":"Zona Norte","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/tucuruvi"},{"bairro":"Vila Guilherme","zona":"Zona Norte","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/vila-guilherme"},{"bairro":"Brás","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/bras"},{"bairro":"Ermelino Matarazzo","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/ermelino-matarazzo"},{"bairro":"Guaianases","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/guaianases"},{"bairro":"Itaim Paulista","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/itaim-paulista"},{"bairro":"Mooca","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/mooca"},{"bairro":"Penha","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/penha"},{"bairro":"Sapopemba","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/sapopemba"},{"bairro":"Tatuapé","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/tatuape"},{"bairro":"Vila Formosa","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/vila-formosa"},{"bairro":"Vila Matilde","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/vila-matilde"},{"bairro":"Vila Prudente","zona":"Zona Leste","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/vila-prudente"},{"bairro":"Bela Vista","zona":"Zona Central","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/bela-vista"},{"bairro":"Consolação","zona":"Zona Central","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/consolacao"},{"bairro":"Liberdade","zona":"Zona Central","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/liberdade"},{"bairro":"República","zona":"Zona Central","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/republica"},{"bairro":"Barueri","zona":"Grande SP","preco_com_nf":530,"pagina":"https://www.padraocacamba.com.br/barueri"},{"bairro":"Carapicuíba","zona":"Grande SP","preco_com_nf":470,"pagina":"https://www.padraocacamba.com.br/carapicuiba"},{"bairro":"Cotia","zona":"Grande SP","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/cotia"},{"bairro":"Guarulhos","zona":"Grande SP","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/guarulhos"},{"bairro":"Osasco","zona":"Grande SP","preco_com_nf":470,"pagina":"https://www.padraocacamba.com.br/osasco"},{"bairro":"Santa Júlia (Itapecerica da Serra)","zona":"Grande SP","preco_com_nf":650,"pagina":null},{"bairro":"Santo André","zona":"Grande SP","preco_com_nf":600,"pagina":"https://www.padraocacamba.com.br/santo-andre"},{"bairro":"São Bernardo do Campo","zona":"Grande SP","preco_com_nf":570,"pagina":"https://www.padraocacamba.com.br/sao-bernardo"}],"zonas":[{"zona":"Centro","preco_padrao":570},{"zona":"Grande SP","preco_padrao":570},{"zona":"Litoral SP","preco_padrao":590},{"zona":"Zona Leste","preco_padrao":600},{"zona":"Zona Norte","preco_padrao":570},{"zona":"Zona Oeste","preco_padrao":570},{"zona":"Zona Sul","preco_padrao":570}]}/*/bloco*/;
const PAGINAS = new Map((RETRATO.bairros || []).map(b => [b.bairro, b.pagina]));

export default async function handler(req, res) {
  // CORS para agentes e integrações
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600'); // cache 1h

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Busca preços por bairro
    const [resBairros, resZonas] = await Promise.all([
      fetch(`${SB_URL}/rest/v1/precos_bairros?ativo=eq.true&select=bairro,zona,preco_com_nf&order=zona,bairro`, {
        headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }
      }),
      fetch(`${SB_URL}/rest/v1/precos_zonas?select=zona,preco_padrao&order=zona`, {
        headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }
      })
    ]);

    const bairros = await resBairros.json();
    const zonas = await resZonas.json();

    // Estrutura limpa para agentes de IA
    const resposta = {
      empresa: {
        nome: "Padrão Caçamba",
        cnpj: "44.538.708/0001-76",
        telefone: "(11) 4237-8757",
        site: "https://www.padraocacamba.com.br",
        desde: 2004
      },
      produto: {
        tipo: "Caçamba estacionária",
        tamanho: "4m³",
        descricao: "Padrão Grande São Paulo. Único tamanho disponível.",
        incluso: ["Nota Fiscal eletrônica", "CTR-e (capital) ou MTR (demais cidades)", "Entrega e retirada"],
        nao_incluso: ["Ajudantes para carga", "Destinação de resíduos especiais"]
      },
      pagamento: {
        forma: "PIX",
        momento: "Somente após a entrega",
        motorista_recebe: false
      },
      entrega: {
        prazo: "Em até 24h após confirmação",
        sem_entrega: "Sábado 4h até domingo 20h",
        permanencia_via_publica: "3 dias (regulamentação Prefeitura SP)"
      },
      precos_por_zona: Array.isArray(zonas) ? zonas.map(z => ({
        zona: z.zona,
        preco_com_nf: z.preco_padrao,
        moeda: "BRL"
      })) : (RETRATO.zonas || []).map(z => ({ zona: z.zona, preco_com_nf: z.preco_padrao, moeda: "BRL" })),
      precos_por_bairro: Array.isArray(bairros) ? bairros.map(b => ({
        bairro: b.bairro,
        zona: b.zona,
        preco_com_nf: b.preco_com_nf,
        moeda: "BRL",
        pagina: PAGINAS.get(b.bairro) || null
      })) : (RETRATO.bairros || []).map(b => ({ ...b, moeda: "BRL" })),
      atualizado_em: new Date().toISOString(),
      nota: "Preços com Nota Fiscal eletrônica inclusa. Bairro sem preço próprio: vale o preço padrão da zona (precos_por_zona)."
    };

    return res.status(200).json(resposta);

  } catch (error) {
    // Fallback com dados estáticos se Supabase falhar
    return res.status(200).json({
      empresa: {
        nome: "Padrão Caçamba",
        cnpj: "44.538.708/0001-76",
        telefone: "(11) 4237-8757",
        site: "https://www.padraocacamba.com.br"
      },
      precos_por_zona: (RETRATO.zonas || []).map(z => ({ zona: z.zona, preco_com_nf: z.preco_padrao, moeda: "BRL" })),
      precos_por_bairro: (RETRATO.bairros || []).map(b => ({ ...b, moeda: "BRL" })),
      atualizado_em: new Date().toISOString(),
      fonte: "fallback_estatico"
    });
  }
}
