const LISTA_FERRAMENTAS = [
    {
        id: "formatador",
        link: "formatador.html",
        disable: false,
        motivo: "",
        categorias: ["codigo", "formatacao"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        textos: {
            pt: {
                titulo: "Formatador de JavaScript",
                desc: "Organize códigos minificados com quebras de linha, indentação automática e estatísticas detalhadas.",
                btn: "Abrir Formatador"
            },
            en: {
                titulo: "JavaScript Formatter",
                desc: "Organize minified code with line breaks, automatic indentation, and detailed size statistics.",
                btn: "Open Formatter"
            }
        }
    },
    {
        id: "decodificador",
        link: "decodificador.html",
        disable: false,
        motivo: "",
        categorias: ["codigo", "seguranca"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
        textos: {
            pt: {
                titulo: "Decodificador e Codificador Eval",
                desc: "Desempacote scripts ofuscados com eval(...) ou converta códigos limpos para o formato empacotado.",
                btn: "Abrir Decodificador"
            },
            en: {
                titulo: "Eval Decoder & Encoder",
                desc: "Unpack obfuscated eval(...) scripts or encode clean JavaScript into packed eval format.",
                btn: "Open Decoder"
            }
        }
    },
    {
        id: "minificador",
        link: "minificador.html",
        disable: false,
        motivo: "",
        categorias: ["codigo", "formatacao"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
        textos: {
            pt: {
                titulo: "Conversor para Linha Única",
                desc: "Junte todo o seu código JS em uma única linha contínua preservando strings, URLs e calculando GZIP.",
                btn: "Abrir Conversor"
            },
            en: {
                titulo: "Single-Line JS Converter",
                desc: "Merge your JS code into a single continuous line preserving strings, URLs, and estimating GZIP size.",
                btn: "Open Converter"
            }
        }
    },
    {
        id: "prosecurity",
        link: "prosecurity.html",
        disable: false,
        motivo: "",
        categorias: ["seguranca"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        textos: {
            pt: {
                titulo: "Núcleo Criptográfico & Auditoria",
                desc: "Audite a entropia de senhas, gere assinaturas digitais SHA-256 e criptografe textos com AES-GCM.",
                btn: "Abrir ProSecurity"
            },
            en: {
                titulo: "Cryptographic Core & Security Audit",
                desc: "Audit password entropy, generate SHA-256 digital signatures, and encrypt payloads with AES-GCM.",
                btn: "Open ProSecurity"
            }
        }
    },
    {
        id: "calculadora",
        link: "calculadora.html",
        disable: false,
        motivo: "",
        categorias: ["negocios"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
        textos: {
            pt: {
                titulo: "Simulador de Precificação Avançado",
                desc: "Calcule seu valor/hora comercial considerando custos fixos, depreciação, férias, impostos e margem de lucro.",
                btn: "Abrir Simulador"
            },
            en: {
                titulo: "Advanced Hourly Pricing Simulator",
                desc: "Calculate your commercial hourly rate factoring in fixed costs, depreciation, PTO, taxes, and profit margin.",
                btn: "Open Simulator"
            }
        }
    },
    {
        id: "prodata",
        link: "prodata.html",
        disable: false,
        motivo: "",
        categorias: ["qa", "codigo"],
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="16" x2="13" y2="16"/></svg>',
        textos: {
            pt: {
                titulo: "Gerador de Dados & Documentos (QA)",
                desc: "Gere CPF, CNPJ (numérico/alfanumérico), RG, CNH, PIS, Título, RENAVAM, cartões e senhas para testes.",
                btn: "Abrir ProData"
            },
            en: {
                titulo: "Test Data & Document Generator (QA)",
                desc: "Generate valid CPF, CNPJ (numeric/alphanumeric), RG, CNH, PIS, RENAVAM, credit cards, and passwords for QA.",
                btn: "Open ProData"
            }
        }
    }
];

