document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       1. LIVE SEARCH LOGIC
       ========================================== */
    const searchInput = document.getElementById('serviceSearch');
    const searchResults = document.getElementById('searchResults');

    const normalizeText = (text) => {
        return text ? text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim() : "";
    };

    const searchData = [
        { 
            title: "Gestão Completa de MEI", 
            icon: "🏢", 
            target: ".card-mei",
            keywords: ["mei", "microempreendedor", "cnpj", "das", "dasn", "nota fiscal", "abrir mei", "regularizar mei", "imposto mei", "boleto mei"] 
        },
        { 
            title: "Declaração de IRPF (Imposto de Renda)", 
            icon: "📑", 
            target: ".card-irpf",
            keywords: ["irpf", "imposto de renda", "renda", "malha fina", "receita federal", "declaracao", "declaração", "impostos", "restituicao", "restituição"] 
        },
        { 
            title: "Consultoria Financeira", 
            icon: "📈", 
            target: ".card-consulting",
            keywords: ["consultoria", "financeiro", "fluxo de caixa", "precificacao", "precificação", "lucro", "dinheiro", "gestao", "organizar empresa"] 
        },
        { 
            title: "Perguntas Frequentes (FAQ)", 
            icon: "❓", 
            target: ".faq-section",
            keywords: ["faq", "duvidas", "dúvidas", "perguntas", "como funciona", "atendimento", "documentos", "estados", "atrasado"] 
        },
        { 
            title: "Como funciona nosso atendimento?", 
            icon: "⚙️", 
            target: ".process-section",
            keywords: ["processo", "passos", "etapas", "diagnostico", "diagnóstico", "digital", "online", "alinhamento"] 
        },
        { 
            title: "Quem é Hilton Cavalcanti?", 
            icon: "👤", 
            target: ".authority-section",
            keywords: ["hilton", "sobre", "biografia", "cra", "registro", "quem e", "experiencia", "contador", "administrador"] 
        },
        { 
            title: "Falar no WhatsApp", 
            icon: "💬", 
            target: ".footer-section",
            keywords: ["whatsapp", "contato", "falar", "telefone", "mensagem", "suporte", "atendimento", "canal"] 
        }
    ];

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', (e) => {
            const rawTerm = e.target.value;
            const term = normalizeText(rawTerm);
            
            if (term.length === 0) {
                searchResults.classList.add('hidden');
                searchResults.style.display = 'none';
                searchResults.innerHTML = '';
                return;
            }

            const filtered = searchData.filter(item => {
                const normTitle = normalizeText(item.title);
                const matchTitle = normTitle.includes(term);
                const matchKeywords = item.keywords.some(kw => normalizeText(kw).includes(term));
                return matchTitle || matchKeywords;
            });

            if (filtered.length > 0) {
                searchResults.innerHTML = filtered.map(item => `
                    <div class="search-item" data-target="${item.target}">
                        <span class="search-item-icon">${item.icon}</span>
                        <span>${item.title}</span>
                    </div>
                `).join('');
                searchResults.classList.remove('hidden');
                searchResults.style.display = 'flex';
            } else {
                searchResults.innerHTML = `
                    <div class="search-item" style="color: rgba(255,255,255,0.5); cursor: default;">
                        Nenhum resultado para "${rawTerm}".
                    </div>
                `;
                searchResults.classList.remove('hidden');
                searchResults.style.display = 'flex';
            }
        });

        // Clique no resultado da busca
        searchResults.addEventListener('click', (e) => {
            const item = e.target.closest('.search-item');
            if (item && item.dataset.target) {
                const targetElement = document.querySelector(item.dataset.target);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(targetElement, 
                            { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0)" },
                            { boxShadow: "0 0 0 10px rgba(212, 175, 55, 0.4)", duration: 0.6, yoyo: true, repeat: 1, ease: "power2.out" }
                        );
                    }
                }
                searchInput.value = '';
                searchResults.classList.add('hidden');
                searchResults.style.display = 'none';
            }
        });

        // Fechar ao clicar fora
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.add('hidden');
                searchResults.style.display = 'none';
            }
        });
    }

    /* ==========================================
       2. FAQ ACCORDION LOGIC
       ========================================== */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-button');
        const content = item.querySelector('.faq-answer-box');
        
        if (btn && content) {
            btn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherContent = otherItem.querySelector('.faq-answer-box');
                    if (otherContent) otherContent.style.maxHeight = null;
                });
                
                if (!isActive) {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        }
    });

    /* ==========================================
       3. GSAP ANIMATIONS (SAFE ENHANCEMENTS)
       ========================================== */
    try {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            gsap.from(".bento-card", {
                scrollTrigger: {
                    trigger: ".services-section",
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            });

            gsap.from(".step-card", {
                scrollTrigger: {
                    trigger: ".process-section",
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            });
        }
    } catch(err) {
        console.warn("GSAP error:", err);
    }
});
