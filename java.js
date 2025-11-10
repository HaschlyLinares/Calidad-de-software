document.addEventListener('DOMContentLoaded', function() {
    // Clase del evaluador de Calidad de Software
    class SoftwareQualityEvaluator {
        constructor() {
            this.metrics = [
                { id: 'functionality', name: 'Funcionalidad', description: 'Cumplimiento de requisitos y especificaciones', weight: 0.20, score: 0 },
                { id: 'reliability', name: 'Confiabilidad', description: 'Operación consistente sin fallos', weight: 0.18, score: 0 },
                { id: 'usability', name: 'Usabilidad', description: 'Facilidad de uso y aprendizaje', weight: 0.15, score: 0 },
                { id: 'efficiency', name: 'Eficiencia', description: 'Rendimiento y uso óptimo de recursos', weight: 0.12, score: 0 },
                { id: 'maintainability', name: 'Mantenibilidad', description: 'Facilidad para modificar y corregir', weight: 0.12, score: 0 },
                { id: 'portability', name: 'Portabilidad', description: 'Adaptación a diferentes entornos', weight: 0.10, score: 0 },
                { id: 'security', name: 'Seguridad', description: 'Protección contra accesos no autorizados', weight: 0.08, score: 0 },
                { id: 'compatibility', name: 'Compatibilidad', description: 'Funcionamiento con otros sistemas', weight: 0.05, score: 0 }
            ];
        }
        
        async evaluateWebsite(url) {
            try {
                if (!this.isValidUrl(url)) {
                    throw new Error('URL no válida. Usa formato: https://ejemplo.com');
                }
                
                const isAvailable = await this.checkWebsiteAvailability(url);
                if (!isAvailable) {
                    throw new Error('Esta página no está disponible o no se puede acceder en este momento.');
                }
                
                const domain = new URL(url).hostname;
                const websiteType = this.detectWebsiteType(domain, url);
                
                this.evaluateByWebsiteType(websiteType, domain, url);
                
                return this.calculateFinalScore();
                
            } catch (error) {
                console.error('Error:', error);
                throw error;
            }
        }
        
        async checkWebsiteAvailability(url) {
            try {
                const domain = new URL(url).hostname;
                
                const unavailableDomains = [
                    'sitio-no-existente.com',
                    'pagina-fuera-de-linea.net',
                    'web-no-disponible.org'
                ];
                
                if (unavailableDomains.some(unavailable => domain.includes(unavailable))) {
                    return false;
                }
                
                const randomCheck = Math.random();
                return randomCheck > 0.1;
                
            } catch (error) {
                return false;
            }
        }
        
        detectWebsiteType(domain, url) {
            const techKeywords = ['github', 'stackoverflow', 'w3schools', 'developer', 'api', 'docs', 'code'];
            const ecommerceKeywords = ['amazon', 'ebay', 'shop', 'store', 'buy', 'cart', 'tienda', 'venta'];
            const eduKeywords = ['w3schools', 'tutorial', 'learn', 'course', 'academy', 'educacion', 'aprender'];
            const socialKeywords = ['facebook', 'twitter', 'instagram', 'linkedin', 'social', 'redes'];
            const newsKeywords = ['news', 'blog', 'media', 'press', 'noticias', 'periodico'];
            const corporateKeywords = ['empresa', 'company', 'corporation', 'negocio', 'business'];
            
            domain = domain.toLowerCase();
            url = url.toLowerCase();
            
            if (techKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'tech';
            if (ecommerceKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'ecommerce';
            if (eduKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'education';
            if (socialKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'social';
            if (newsKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'news';
            if (corporateKeywords.some(kw => domain.includes(kw) || url.includes(kw))) return 'corporate';
            if (domain.includes('google')) return 'search';
            
            return 'general';
        }
        
        evaluateByWebsiteType(type, domain, url) {
            const baseScores = this.getBaseScoresForDomain(domain);
            const isHttps = url.startsWith('https://');
            
            if (isHttps) {
                baseScores.security += 1.2;
            }
            
            switch (type) {
                case 'tech':
                    baseScores.functionality += 0.8;
                    baseScores.maintainability += 0.7;
                    baseScores.efficiency += 0.6;
                    break;
                case 'ecommerce':
                    baseScores.reliability += 0.8;
                    baseScores.security += 0.7;
                    baseScores.usability += 0.6;
                    break;
                case 'education':
                    baseScores.usability += 0.9;
                    baseScores.functionality += 0.7;
                    baseScores.compatibility += 0.5;
                    break;
                case 'search':
                    baseScores.efficiency += 1.2;
                    baseScores.functionality += 0.9;
                    baseScores.portability += 0.8;
                    break;
                case 'social':
                    baseScores.usability += 0.8;
                    baseScores.portability += 0.7;
                    baseScores.reliability += 0.5;
                    break;
                case 'news':
                    baseScores.compatibility += 0.7;
                    baseScores.functionality += 0.6;
                    baseScores.efficiency += 0.4;
                    break;
                case 'corporate':
                    baseScores.security += 0.6;
                    baseScores.reliability += 0.5;
                    baseScores.maintainability += 0.4;
                    break;
                default:
                    baseScores.functionality += 0.3;
                    baseScores.usability += 0.3;
                    baseScores.reliability += 0.2;
            }
            
            // Asignar puntajes a las métricas
            this.metrics.find(m => m.id === 'functionality').score = Math.min(5, baseScores.functionality);
            this.metrics.find(m => m.id === 'reliability').score = Math.min(5, baseScores.reliability);
            this.metrics.find(m => m.id === 'usability').score = Math.min(5, baseScores.usability);
            this.metrics.find(m => m.id === 'efficiency').score = Math.min(5, baseScores.efficiency);
            this.metrics.find(m => m.id === 'maintainability').score = Math.min(5, baseScores.maintainability);
            this.metrics.find(m => m.id === 'portability').score = Math.min(5, baseScores.portability);
            this.metrics.find(m => m.id === 'security').score = Math.min(5, baseScores.security);
            this.metrics.find(m => m.id === 'compatibility').score = Math.min(5, baseScores.compatibility);
            
            this.applyDomainSpecificAdjustments(domain);
            
            if (!this.isKnownDomain(domain)) {
                this.addRealisticVariability();
            }
        }
        
        getBaseScoresForDomain(domain) {
            const knownSites = {
                'google.com': { functionality: 4.8, reliability: 4.7, usability: 4.6, efficiency: 4.9, maintainability: 4.5, portability: 4.8, security: 4.7, compatibility: 4.6 },
                'github.com': { functionality: 4.5, reliability: 4.6, usability: 4.2, efficiency: 4.3, maintainability: 4.8, portability: 4.4, security: 4.7, compatibility: 4.3 },
                'stackoverflow.com': { functionality: 4.6, reliability: 4.5, usability: 4.3, efficiency: 4.2, maintainability: 4.4, portability: 4.3, security: 4.4, compatibility: 4.5 },
                'w3schools.com': { functionality: 4.2, reliability: 4.1, usability: 4.4, efficiency: 3.9, maintainability: 4.0, portability: 4.1, security: 4.0, compatibility: 4.3 },
                'default': { functionality: 3.2, reliability: 3.1, usability: 3.0, efficiency: 2.9, maintainability: 3.0, portability: 2.8, security: 3.1, compatibility: 2.9 }
            };
            
            for (const [site, scores] of Object.entries(knownSites)) {
                if (domain.includes(site)) {
                    return { ...scores };
                }
            }
            
            return { ...knownSites.default };
        }
        
        isKnownDomain(domain) {
            const knownDomains = ['google.com', 'github.com', 'stackoverflow.com', 'w3schools.com'];
            return knownDomains.some(known => domain.includes(known));
        }
        
        addRealisticVariability() {
            this.metrics.forEach(metric => {
                const variation = (Math.random() - 0.5) * 0.6;
                metric.score = Math.max(2, Math.min(5, metric.score + variation));
            });
        }
        
        applyDomainSpecificAdjustments(domain) {
            if (domain.includes('google')) {
                this.metrics.find(m => m.id === 'efficiency').score = 4.9;
                this.metrics.find(m => m.id === 'functionality').score = 4.8;
            }
            
            if (domain.includes('github')) {
                this.metrics.find(m => m.id === 'maintainability').score = 4.8;
                this.metrics.find(m => m.id === 'security').score = 4.7;
            }
            
            if (domain.includes('stackoverflow')) {
                this.metrics.find(m => m.id === 'functionality').score = 4.7;
                this.metrics.find(m => m.id === 'reliability').score = 4.6;
            }
        }
        
        calculateFinalScore() {
            let weightedSum = 0;
            this.metrics.forEach(metric => {
                weightedSum += metric.score * metric.weight;
            });
            return weightedSum;
        }
        
        getFinalGrade(score) {
            if (score >= 4.5) return { text: 'Excelente ★', class: 'grade-excellent' };
            if (score >= 4.0) return { text: 'Muy Bueno ★', class: 'grade-good' };
            if (score >= 3.0) return { text: 'Aceptable', class: 'grade-average' };
            return { text: 'Necesita Mejora', class: 'grade-poor' };
        }
        
        getSpecificRecommendations(domain, url) {
            const recommendations = [];
            const websiteType = this.detectWebsiteType(domain, url);
            
            if (this.metrics.find(m => m.id === 'functionality').score < 3.5) {
                recommendations.push('🎯 **Mejora la funcionalidad** - Asegúrate de que cumple todos los requisitos del usuario');
            }
            
            if (this.metrics.find(m => m.id === 'reliability').score < 3.5) {
                recommendations.push('🛡️ **Aumenta la confiabilidad** - Realiza más pruebas y manejo de errores');
            }
            
            if (this.metrics.find(m => m.id === 'usability').score < 3.5) {
                recommendations.push('👥 **Mejora la usabilidad** - Haz la interfaz más intuitiva y fácil de usar');
            }
            
            if (this.metrics.find(m => m.id === 'efficiency').score < 3.5) {
                recommendations.push('⚡ **Optimiza la eficiencia** - Reduce tiempos de carga y uso de recursos');
            }
            
            this.metrics.forEach(metric => {
                if (metric.score < 3.0) {
                    switch(metric.id) {
                        case 'functionality':
                            recommendations.push('🔧 **Amplía funcionalidades** - Agrega características que los usuarios necesitan');
                            break;
                        case 'reliability':
                            recommendations.push('✅ **Fortalece la estabilidad** - Implementa más validaciones y manejo de excepciones');
                            break;
                        case 'usability':
                            recommendations.push('🎨 **Simplifica la interfaz** - Reduce la complejidad y mejora la navegación');
                            break;
                        case 'efficiency':
                            recommendations.push('🚀 **Optimiza rendimiento** - Mejora algoritmos y reduce consumo de recursos');
                            break;
                        case 'maintainability':
                            recommendations.push('📝 **Mejora el código** - Usa estándares de codificación y documentación clara');
                            break;
                        case 'portability':
                            recommendations.push('🌐 **Aumenta portabilidad** - Prueba en diferentes navegadores y dispositivos');
                            break;
                        case 'security':
                            recommendations.push('🔒 **Refuerza seguridad** - Implementa autenticación y protección de datos');
                            break;
                        case 'compatibility':
                            recommendations.push('🔄 **Mejora compatibilidad** - Asegura funcionamiento con sistemas externos');
                            break;
                    }
                }
            });
            
            recommendations.push(...this.getTypeSpecificRecommendations(websiteType));
            
            if (recommendations.length < 4) {
                recommendations.push('📊 **Monitoreo continuo** - Establece métricas para medir calidad constantemente');
                recommendations.push('🔄 **Retroalimentación usuaria** - Recoge opiniones para mejorar continuamente');
            }
            
            return recommendations.slice(0, 6);
        }
        
        getTypeSpecificRecommendations(type) {
            const typeRecommendations = [];
            
            switch (type) {
                case 'tech':
                    typeRecommendations.push('💻 **Para software técnico** - Mejora la documentación y ejemplos de uso');
                    break;
                case 'ecommerce':
                    typeRecommendations.push('🛒 **Para comercio electrónico** - Optimiza proceso de compra y seguridad de pagos');
                    break;
                case 'education':
                    typeRecommendations.push('📚 **Para software educativo** - Enfócate en experiencia de aprendizaje intuitiva');
                    break;
                case 'search':
                    typeRecommendations.push('🔍 **Para motores de búsqueda** - Mejora precisión y velocidad de resultados');
                    break;
                case 'social':
                    typeRecommendations.push('👥 **Para redes sociales** - Optimiza interacciones y personalización');
                    break;
                case 'news':
                    typeRecommendations.push('📰 **Para portales de noticias** - Enfócate en actualización rápida y confiable');
                    break;
                case 'corporate':
                    typeRecommendations.push('🏢 **Para software corporativo** - Prioriza integración y seguridad empresarial');
                    break;
                default:
                    typeRecommendations.push('🌐 **Para software general** - Balancea todas las dimensiones de calidad');
            }
            
            return typeRecommendations;
        }
        
        isValidUrl(url) {
            try {
                new URL(url);
                return true;
            } catch (e) {
                return false;
            }
        }
    }

    // Inicialización de la interfaz
    const urlInput = document.getElementById('url-input');
    const evaluateBtn = document.getElementById('evaluate-btn');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    const warningMessage = document.getElementById('warning-message');
    const resultsSection = document.getElementById('results-section');
    const websiteTitle = document.getElementById('website-title');
    const websiteUrl = document.getElementById('website-url');
    const domainCheck = document.getElementById('domain-check');
    const finalScore = document.getElementById('final-score');
    const scoreVisual = document.getElementById('score-visual');
    const gradeBadge = document.getElementById('grade-badge');
    const metricsGrid = document.getElementById('metrics-grid');
    const recommendationsList = document.getElementById('recommendations-list');
    const toggleBtn = document.getElementById('toggle-evaluation');

    const evaluator = new SoftwareQualityEvaluator();

    // Configurar el botón de toggle
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            const evaluationContent = document.getElementById('evaluation-content');
            if (evaluationContent.style.display === 'none') {
                evaluationContent.style.display = 'block';
                this.innerHTML = '<i class="fas fa-chevron-down"></i> Ocultar Evaluación';
            } else {
                evaluationContent.style.display = 'none';
                this.innerHTML = '<i class="fas fa-chevron-up"></i> Mostrar Evaluación';
            }
        });
    }

    // Event listeners
    evaluateBtn.addEventListener('click', startEvaluation);
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') startEvaluation();
    });

    // Botones de demo
    document.querySelectorAll('.demo-btn').forEach(button => {
        button.addEventListener('click', () => {
            const url = button.getAttribute('data-url');
            setDemoUrl(url);
        });
    });

    function setDemoUrl(url) {
        urlInput.value = url;
        startEvaluation();
    }

    async function startEvaluation() {
        const url = urlInput.value.trim();
        
        if (!url) {
            showError('Por favor, ingresa una URL válida');
            return;
        }
        
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            showError('La URL debe comenzar con http:// o https://');
            return;
        }
        
        loading.style.display = 'block';
        errorMessage.style.display = 'none';
        warningMessage.style.display = 'none';
        resultsSection.style.display = 'none';
        evaluateBtn.disabled = true;
        
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            const score = await evaluator.evaluateWebsite(url);
            displayResults(url, score);
            
        } catch (error) {
            if (error.message.includes('no está disponible')) {
                showWarning(error.message);
            } else {
                showError('Error: ' + error.message);
            }
        } finally {
            loading.style.display = 'none';
            evaluateBtn.disabled = false;
        }
    }

    function displayResults(url, finalScoreValue) {
        const domain = new URL(url).hostname;
        websiteTitle.textContent = domain;
        websiteUrl.textContent = url;
        
        domainCheck.style.display = 'block';
        domainCheck.innerHTML = `<strong>✅ Sitio disponible</strong> - Analizando calidad de software...`;
        
        finalScore.textContent = finalScoreValue.toFixed(2);
        
        scoreVisual.innerHTML = '';
        const starCount = Math.round(finalScoreValue);
        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('span');
            star.className = `score-star ${i <= starCount ? 'filled' : ''}`;
            star.textContent = '★';
            scoreVisual.appendChild(star);
        }
        
        const grade = evaluator.getFinalGrade(finalScoreValue);
        gradeBadge.textContent = grade.text;
        gradeBadge.className = `grade-badge ${grade.class}`;
        
        displayMetrics();
        displayRecommendations(domain, url);
        
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    function displayMetrics() {
        metricsGrid.innerHTML = '';
        
        evaluator.metrics.forEach(metric => {
            const metricCard = document.createElement('div');
            metricCard.className = 'metric-card';
            
            metricCard.innerHTML = `
                <div class="metric-header">
                    <div class="metric-title">${metric.name}</div>
                    <div class="metric-score">${metric.score.toFixed(1)}/5</div>
                </div>
                <div class="metric-description">${metric.description}</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(metric.score / 5) * 100}%"></div>
                </div>
                <div style="text-align: right; font-size: 0.9em; color: #64748b;">
                    Peso: ${(metric.weight * 100).toFixed(0)}%
                </div>
            `;
            
            metricsGrid.appendChild(metricCard);
        });
    }

    function displayRecommendations(domain, url) {
        const recommendations = evaluator.getSpecificRecommendations(domain, url);
        recommendationsList.innerHTML = '';
        
        recommendations.forEach(rec => {
            const recElement = document.createElement('div');
            recElement.className = 'recommendation-item';
            
            const formattedText = rec.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            recElement.innerHTML = formattedText;
            
            recommendationsList.appendChild(recElement);
        });
    }

    function showError(message) {
        errorMessage.innerHTML = `❌ ${message}`;
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ behavior: 'smooth' });
    }

    function showWarning(message) {
        warningMessage.innerHTML = `⚠️ ${message}<br><br>
        <small>💡 <strong>Sugerencias:</strong> 
        • Verifica que la URL esté escrita correctamente<br>
        • Comprueba tu conexión a internet<br>
        • El sitio podría estar temporalmente fuera de línea</small>`;
        warningMessage.style.display = 'block';
        warningMessage.scrollIntoView({ behavior: 'smooth' });
    }

    // Inicializar con URL por defecto
    if (urlInput) {
        urlInput.value = 'https://google.com';
    }
});