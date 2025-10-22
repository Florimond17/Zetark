/* ========================================
   JAVASCRIPT GLOBAL - TOUTES LES PAGES
   ======================================== */

// ========================================
// FONCTIONS COMMUNES - MODAL
// ========================================

// Éléments DOM communs
const modal = document.getElementById('modalOverlay');
const nosServicesBtn = document.getElementById('nosServicesBtn');
const closeModalBtn = document.getElementById('closeModal');

// Gestion du Modal (commun à toutes les pages)
if (nosServicesBtn && modal && closeModalBtn) {
    nosServicesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', function() {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// ========================================
// PAGE D'ACCUEIL (INDEX)
// ========================================

// Données du carrousel
const partners = [
    { name: "La French Tech", logo: "🇫🇷" },
    { name: "Entreprendre Coudekerque", logo: "🏢" },
    { name: "Coudekerque Entreprends", logo: "🚀" }
];

let currentSlide = 0;

// Éléments du carrousel
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselSlide = document.querySelector('.carousel-slide');

// Fonction pour mettre à jour le carrousel
function updateCarousel() {
    const logoElement = document.querySelector('.partner-logo');
    const nameElement = document.querySelector('.partner-name');
    
    if (logoElement && nameElement) {
        logoElement.textContent = partners[currentSlide].logo;
        nameElement.textContent = partners[currentSlide].name;
    }
}

// Navigation du carrousel
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + partners.length) % partners.length;
        updateCarousel();
    });

    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % partners.length;
        updateCarousel();
    });

    // Initialisation
    updateCarousel();
}

// ========================================
// PAGE SIMULATION
// ========================================

const calculateBtn = document.getElementById('calculateBtn');
const resultSection = document.getElementById('result');
const sendQuoteBtn = document.getElementById('sendQuoteBtn');

// Fonction de calcul du devis
if (calculateBtn) {
    calculateBtn.addEventListener('click', function() {
        let monthlyCost = 0;
        let uniqueCost = 0;
        let selectedServices = [];

        // Internet
        const internetType = document.getElementById('internetType');
        if (internetType) {
            const internetValue = parseFloat(internetType.value);
            if (internetValue > 0) {
                monthlyCost += internetValue;
                selectedServices.push(internetType.options[internetType.selectedIndex].text);
            }
        }

        // Backup 4G
        const backup4g = document.getElementById('backup4g');
        if (backup4g && backup4g.checked) {
            monthlyCost += parseFloat(backup4g.value);
            selectedServices.push('Backup 4G - 29.99€/mois');
        }

        // Téléphonie IP
        const telephoneIP = document.getElementById('telephoneIP');
        if (telephoneIP) {
            const telephoneValue = parseFloat(telephoneIP.value);
            if (telephoneValue > 0) {
                monthlyCost += telephoneValue;
                selectedServices.push(telephoneIP.options[telephoneIP.selectedIndex].text);
            }
        }

        // Lignes mobiles
        const nbMobiles = document.getElementById('nbMobiles');
        if (nbMobiles) {
            const mobileCount = parseInt(nbMobiles.value);
            if (mobileCount > 0) {
                const mobileCost = mobileCount * 15;
                monthlyCost += mobileCost;
                selectedServices.push(`${mobileCount} ligne(s) mobile(s) - ${mobileCost}€/mois`);
            }
        }

        // Studio messages
        const studioMessage = document.getElementById('studioMessage');
        if (studioMessage && studioMessage.checked) {
            uniqueCost += parseFloat(studioMessage.value);
            selectedServices.push('Studio messages d\'accueil - 99€ (unique)');
        }

        // Antivirus
        const antivirus = document.getElementById('antivirus');
        if (antivirus && antivirus.checked) {
            monthlyCost += parseFloat(antivirus.value);
            selectedServices.push('Antivirus Pro - 9.99€/mois');
        }

        // Pare-feu
        const parefeu = document.getElementById('parefeu');
        if (parefeu && parefeu.checked) {
            monthlyCost += parseFloat(parefeu.value);
            selectedServices.push('Pare-feu Avancé - 29.99€/mois');
        }

        // Sauvegarde
        const sauvegarde = document.getElementById('sauvegarde');
        if (sauvegarde && sauvegarde.checked) {
            monthlyCost += parseFloat(sauvegarde.value);
            selectedServices.push('Sauvegarde Externalisée - 49.99€/mois');
        }

        // Chiffrement
        const chiffrement = document.getElementById('chiffrement');
        if (chiffrement && chiffrement.checked) {
            monthlyCost += parseFloat(chiffrement.value);
            selectedServices.push('Chiffrement des données - 19.99€/mois');
        }

        // Serveur
        const serveur = document.getElementById('serveur');
        if (serveur) {
            const serveurValue = parseFloat(serveur.value);
            if (serveurValue > 0) {
                monthlyCost += serveurValue;
                selectedServices.push(serveur.options[serveur.selectedIndex].text);
            }
        }

        // Messagerie
        const messagerie = document.getElementById('messagerie');
        const nbUtilisateurs = document.getElementById('nbUtilisateurs');
        if (messagerie && messagerie.checked && nbUtilisateurs) {
            const userCount = parseInt(nbUtilisateurs.value);
            if (userCount > 0) {
                const messagerieCost = userCount * parseFloat(messagerie.value);
                monthlyCost += messagerieCost;
                selectedServices.push(`Messagerie professionnelle pour ${userCount} utilisateur(s) - ${messagerieCost.toFixed(2)}€/mois`);
            }
        }

        // Partage de fichiers
        const partage = document.getElementById('partage');
        if (partage && partage.checked) {
            monthlyCost += parseFloat(partage.value);
            selectedServices.push('Partage de fichiers - 39.99€/mois');
        }

        // Calcul du total annuel
        const yearCost = (monthlyCost * 12) + uniqueCost;

        // Affichage des résultats
        const monthlyCostEl = document.getElementById('monthlyCost');
        const uniqueCostEl = document.getElementById('uniqueCost');
        const yearCostEl = document.getElementById('yearCost');
        
        if (monthlyCostEl) monthlyCostEl.textContent = monthlyCost.toFixed(2) + '€';
        if (uniqueCostEl) uniqueCostEl.textContent = uniqueCost.toFixed(2) + '€';
        if (yearCostEl) yearCostEl.textContent = yearCost.toFixed(2) + '€';

        // Affichage des détails
        const resultDetails = document.getElementById('resultDetails');
        if (resultDetails) {
            if (selectedServices.length > 0) {
                let detailsHTML = '<h3>Services sélectionnés :</h3><ul>';
                selectedServices.forEach(service => {
                    detailsHTML += `<li>${service}</li>`;
                });
                detailsHTML += '</ul>';
                resultDetails.innerHTML = detailsHTML;
            } else {
                resultDetails.innerHTML = '<p>Aucun service sélectionné</p>';
            }
        }

        // Afficher la section résultat
        if (resultSection) {
            resultSection.classList.add('active');
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

// Gestion de l'envoi du devis
if (sendQuoteBtn) {
    sendQuoteBtn.addEventListener('click', function() {
        const monthlyCost = document.getElementById('monthlyCost').textContent;
        const uniqueCost = document.getElementById('uniqueCost').textContent;
        const yearCost = document.getElementById('yearCost').textContent;
        
        alert(`Devis prêt à être envoyé :\n\nCoût mensuel : ${monthlyCost}\nFrais uniques : ${uniqueCost}\nTotal première année : ${yearCost}\n\nFonctionnalité d'envoi par email à implémenter.`);
    });
}

// Gestion des champs dépendants
const messagerieCheckbox = document.getElementById('messagerie');
const nbUtilisateursInput = document.getElementById('nbUtilisateurs');

if (messagerieCheckbox && nbUtilisateursInput) {
    messagerieCheckbox.addEventListener('change', function() {
        if (this.checked) {
            nbUtilisateursInput.disabled = false;
            if (nbUtilisateursInput.value == 0) {
                nbUtilisateursInput.value = 1;
            }
        } else {
            nbUtilisateursInput.disabled = true;
        }
    });

    // Initialisation
    nbUtilisateursInput.disabled = true;
}

// ========================================
// PAGE CONTACT
// ========================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Validation du formulaire de contact
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des valeurs
        const nom = document.getElementById('nom').value.trim();
        const prenom = document.getElementById('prenom').value.trim();
        const email = document.getElementById('email').value.trim();
        const telephone = document.getElementById('telephone').value.trim();
        const sujet = document.getElementById('sujet').value;
        const message = document.getElementById('message').value.trim();
        
        // Validation basique
        if (!nom || !prenom || !email || !telephone || !message) {
            showMessage('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }
        
        // Validation de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }
        
        // Validation du téléphone (format français basique)
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        if (!phoneRegex.test(telephone)) {
            showMessage('Veuillez entrer un numéro de téléphone valide.', 'error');
            return;
        }
        
        // Simulation d'envoi du formulaire
        simulateFormSubmission({
            nom: nom,
            prenom: prenom,
            email: email,
            telephone: telephone,
            sujet: sujet,
            message: message
        });
    });

    // Validation en temps réel pour l'email
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.style.borderColor = '#d32f2f';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }

    // Validation en temps réel pour le téléphone
    const telephoneInput = document.getElementById('telephone');
    if (telephoneInput) {
        telephoneInput.addEventListener('blur', function() {
            const telephone = this.value.trim();
            const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
            
            if (telephone && !phoneRegex.test(telephone)) {
                this.style.borderColor = '#d32f2f';
            } else {
                this.style.borderColor = '#ddd';
            }
        });

        // Formatage automatique du numéro de téléphone
        telephoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            
            // Formatage basique pour les numéros français
            if (value.startsWith('0') && value.length > 1) {
                value = value.match(/.{1,2}/g).join(' ');
                e.target.value = value;
            }
        });
    }
}

// Fonction pour simuler l'envoi du formulaire
function simulateFormSubmission(data) {
    const submitBtn = contactForm.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
    }
    
    // Simulation d'un délai d'envoi
    setTimeout(function() {
        showMessage('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
        
        contactForm.reset();
        
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer le message';
        }
        
        console.log('Données du formulaire:', data);
        
        if (formMessage) {
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, 1500);
}

// Fonction pour afficher les messages
function showMessage(text, type) {
    if (formMessage) {
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        if (type === 'error') {
            setTimeout(function() {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// ========================================
// PAGE CYBERATTAQUE
// ========================================

// Gestion du lien d'appel direct
const callLink = document.querySelector('.call-link a');
if (callLink) {
    callLink.addEventListener('click', function(e) {
        // Vérifier si l'appareil peut passer des appels
        if (!navigator.userAgent.match(/Mobile|Tablet|Android|iPhone|iPad/i)) {
            e.preventDefault();
            alert('Numéro d\'urgence : 03.66.80.80.80\n\nCe lien fonctionne uniquement sur mobile.');
        }
    });
}

// Animation au scroll pour le contenu
const textContent = document.querySelector('.text-content');
const imageContainer = document.querySelector('.image-container');

// Observer pour animations au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Ajouter des styles initiaux pour l'animation
if (textContent) {
    textContent.style.opacity = '0';
    textContent.style.transform = 'translateY(20px)';
    textContent.style.transition = 'all 0.6s ease-out';
    observer.observe(textContent);
}

if (imageContainer) {
    imageContainer.style.opacity = '0';
    imageContainer.style.transform = 'translateX(-20px)';
    imageContainer.style.transition = 'all 0.6s ease-out';
    observer.observe(imageContainer);
}

// Gestion du bouton de contact d'urgence
const contactBtn = document.querySelector('.contact-btn');
if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
        // Confirmation avant redirection
        const confirmRedirect = confirm('Vous allez être redirigé vers la page de contact. Continuer ?');
        if (!confirmRedirect) {
            e.preventDefault();
        }
    });
}

// Mettre en évidence le numéro d'urgence au survol
const urgencePhone = document.querySelector('.urgence-content strong');
if (urgencePhone) {
    urgencePhone.style.cursor = 'pointer';
    urgencePhone.addEventListener('click', function() {
        // Copier le numéro dans le presse-papiers
        const phoneNumber = this.textContent;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(phoneNumber).then(function() {
                alert('Numéro copié : ' + phoneNumber);
            }).catch(function(err) {
                console.error('Erreur lors de la copie:', err);
            });
        } else {
            alert('Numéro d\'urgence : ' + phoneNumber);
        }
    });
}
// ========================================
// PAGE LOGIN / SIGNUP
// ========================================

// Éléments DOM
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginFormContainer = document.getElementById('loginForm');
const signupFormContainer = document.getElementById('signupForm');
const loginFormElement = document.getElementById('loginFormElement');
const signupFormElement = document.getElementById('signupFormElement');
const loginMessage = document.getElementById('loginMessage');
const signupMessage = document.getElementById('signupMessage');

// Gestion des onglets
if (loginTab && signupTab) {
    loginTab.addEventListener('click', function() {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginFormContainer.classList.remove('hidden');
        signupFormContainer.classList.add('hidden');
    });

    signupTab.addEventListener('click', function() {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupFormContainer.classList.remove('hidden');
        loginFormContainer.classList.add('hidden');
    });
}

// Gestion du formulaire de connexion
if (loginFormElement) {
    loginFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        // Validation
        if (!email || !password) {
            showAuthMessage('Veuillez remplir tous les champs.', 'error', loginMessage);
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAuthMessage('Veuillez entrer une adresse email valide.', 'error', loginMessage);
            return;
        }
        
        // Simulation de connexion
        const submitBtn = loginFormElement.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Connexion en cours...';
        
        setTimeout(function() {
            showAuthMessage('Connexion réussie ! Redirection...', 'success', loginMessage);
            loginFormElement.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Se connecter';
            
            // Redirection vers un dashboard (à implémenter)
            setTimeout(function() {
                console.log('Redirection vers le dashboard');
            }, 1500);
        }, 1500);
    });
}

// Gestion du formulaire d'inscription
if (signupFormElement) {
    signupFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = document.getElementById('signupNom').value.trim();
        const prenom = document.getElementById('signupPrenom').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const telephone = document.getElementById('signupTelephone').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;
        
        // Validation
        if (!nom || !prenom || !email || !telephone || !password || !confirmPassword) {
            showAuthMessage('Veuillez remplir tous les champs obligatoires.', 'error', signupMessage);
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAuthMessage('Veuillez entrer une adresse email valide.', 'error', signupMessage);
            return;
        }
        
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        if (!phoneRegex.test(telephone)) {
            showAuthMessage('Veuillez entrer un numéro de téléphone valide.', 'error', signupMessage);
            return;
        }
        
        if (password.length < 8) {
            showAuthMessage('Le mot de passe doit contenir au moins 8 caractères.', 'error', signupMessage);
            return;
        }
        
        if (password !== confirmPassword) {
            showAuthMessage('Les mots de passe ne correspondent pas.', 'error', signupMessage);
            return;
        }
        
        if (!acceptTerms) {
            showAuthMessage('Vous devez accepter les conditions générales.', 'error', signupMessage);
            return;
        }
        
        // Simulation d'inscription
        const submitBtn = signupFormElement.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Création en cours...';
        
        setTimeout(function() {
            showAuthMessage('Compte créé avec succès ! Vous pouvez maintenant vous connecter.', 'success', signupMessage);
            signupFormElement.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Créer mon compte';
            
            // Basculer vers l'onglet connexion après 2 secondes
            setTimeout(function() {
                if (loginTab) loginTab.click();
            }, 2000);
        }, 1500);
    });
    
    // Formatage du téléphone
    const signupTelephone = document.getElementById('signupTelephone');
    if (signupTelephone) {
        signupTelephone.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.startsWith('0') && value.length > 1) {
                value = value.match(/.{1,2}/g).join(' ');
                e.target.value = value;
            }
        });
    }
}

// Fonction pour afficher les messages d'authentification
function showAuthMessage(text, type, element) {
    if (element) {
        element.textContent = text;
        element.className = 'form-message ' + type;
        element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        if (type === 'error') {
            setTimeout(function() {
                element.style.display = 'none';
            }, 5000);
        }
    }
}

// ========================================
// PAGE FORFAITS - FILTRES
// ========================================

// Éléments DOM
const filterButtons = document.querySelectorAll('.filter-btn');
const pricingSections = document.querySelectorAll('.pricing-section');

// Gestion des filtres
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Récupérer la catégorie
            const category = this.getAttribute('data-category');
            
            // Filtrer les sections
            pricingSections.forEach(section => {
                const sectionCategory = section.getAttribute('data-category');
                
                if (category === 'all' || category === sectionCategory) {
                    section.style.display = 'block';
                    // Animation d'apparition
                    section.style.opacity = '0';
                    setTimeout(() => {
                        section.style.transition = 'opacity 0.5s';
                        section.style.opacity = '1';
                    }, 10);
                } else {
                    section.style.display = 'none';
                }
            });
            
            // Scroll vers la première section visible
            setTimeout(() => {
                const firstVisibleSection = document.querySelector('.pricing-section[style*="display: block"]');
                if (firstVisibleSection && category !== 'all') {
                    firstVisibleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        });
    });
}
// ========================================
// PAGE PARRAINAGE
// ========================================

// Formulaire de parrainage
const parrainageForm = document.getElementById('parrainageForm');
const parrainageMessage = document.getElementById('parrainageMessage');

if (parrainageForm) {
    parrainageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des valeurs
        const parrainNom = document.getElementById('parrainNom').value.trim();
        const parrainPrenom = document.getElementById('parrainPrenom').value.trim();
        const parrainEmail = document.getElementById('parrainEmail').value.trim();
        const parrainTelephone = document.getElementById('parrainTelephone').value.trim();
        
        const filleulNom = document.getElementById('filleulNom').value.trim();
        const filleulPrenom = document.getElementById('filleulPrenom').value.trim();
        const filleulEntreprise = document.getElementById('filleulEntreprise').value.trim();
        const filleulEmail = document.getElementById('filleulEmail').value.trim();
        const filleulTelephone = document.getElementById('filleulTelephone').value.trim();
        
        const acceptConditions = document.getElementById('acceptConditions').checked;
        
        // Validation
        if (!parrainNom || !parrainPrenom || !parrainEmail || !parrainTelephone ||
            !filleulNom || !filleulPrenom || !filleulEntreprise || !filleulEmail || !filleulTelephone) {
            showParrainageMessage('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(parrainEmail) || !emailRegex.test(filleulEmail)) {
            showParrainageMessage('Veuillez entrer des adresses email valides.', 'error');
            return;
        }
        
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        if (!phoneRegex.test(parrainTelephone) || !phoneRegex.test(filleulTelephone)) {
            showParrainageMessage('Veuillez entrer des numéros de téléphone valides.', 'error');
            return;
        }
        
        if (!acceptConditions) {
            showParrainageMessage('Vous devez accepter les conditions du programme.', 'error');
            return;
        }
        
        // Simulation d'envoi
        const submitBtn = parrainageForm.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
        
        setTimeout(function() {
            showParrainageMessage('Merci pour votre parrainage ! Nous contacterons votre filleul dans les 48 heures. Vous recevrez un email de confirmation.', 'success');
            parrainageForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer mon Parrainage';
        }, 1500);
    });
    
    // Formatage téléphone parrain
    const parrainTelephone = document.getElementById('parrainTelephone');
    if (parrainTelephone) {
        parrainTelephone.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.startsWith('0') && value.length > 1) {
                value = value.match(/.{1,2}/g).join(' ');
                e.target.value = value;
            }
        });
    }
    
    // Formatage téléphone filleul
    const filleulTelephone = document.getElementById('filleulTelephone');
    if (filleulTelephone) {
        filleulTelephone.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.startsWith('0') && value.length > 1) {
                value = value.match(/.{1,2}/g).join(' ');
                e.target.value = value;
            }
        });
    }
}

// Fonction pour afficher les messages
function showParrainageMessage(text, type) {
    if (parrainageMessage) {
        parrainageMessage.textContent = text;
        parrainageMessage.className = 'form-message ' + type;
        parrainageMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        if (type === 'error') {
            setTimeout(function() {
                parrainageMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// FAQ Accordéon
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Fermer tous les autres items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle l'item actuel
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ========================================
// MENU DROPDOWN NOS SERVICES - MOBILE
// ========================================

// Gestion du menu dropdown sur mobile
if (window.innerWidth <= 768) {
    const navDropdown = document.querySelector('.nav-dropdown');
    const navLinkServices = document.querySelector('.nav-link-services');
    const hasSubmenuItems = document.querySelectorAll('.has-submenu');
    
    // Clic sur "Nos Services" en mobile
    if (navLinkServices) {
        navLinkServices.addEventListener('click', function(e) {
            e.preventDefault();
            navDropdown.classList.toggle('mobile-active');
        });
    }
    
    // Clic sur les items avec sous-menu en mobile
    hasSubmenuItems.forEach(item => {
        item.querySelector('a').addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                item.classList.toggle('mobile-active');
            }
        });
    });
}

// Fermer le menu si on clique ailleurs
document.addEventListener('click', function(e) {
    const navDropdown = document.querySelector('.nav-dropdown');
    if (navDropdown && !navDropdown.contains(e.target)) {
        navDropdown.classList.remove('mobile-active');
        document.querySelectorAll('.has-submenu').forEach(item => {
            item.classList.remove('mobile-active');
        });
    }
});

// ========================================
// MENU DROPDOWN - GESTION AMÉLIORÉE (10 secondes)
// ========================================

// Gestion du menu dropdown avec délai de 10 secondes
let dropdownTimeout;
let submenuTimeout;

const navDropdown = document.querySelector('.nav-dropdown');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (navDropdown && dropdownMenu && window.innerWidth > 768) {
    // Ouvrir le menu principal
    navDropdown.addEventListener('mouseenter', function() {
        clearTimeout(dropdownTimeout);
        dropdownMenu.style.display = 'block';
    });
    
    // Fermer le menu principal avec délai de 10 secondes
    navDropdown.addEventListener('mouseleave', function() {
        dropdownTimeout = setTimeout(function() {
            dropdownMenu.style.display = 'none';
            // Fermer tous les sous-menus
            document.querySelectorAll('.submenu').forEach(sub => {
                sub.style.display = 'none';
            });
        }, 10000); // 10 secondes (10000 millisecondes)
    });
    
    // Maintenir le menu ouvert quand la souris est dessus
    dropdownMenu.addEventListener('mouseenter', function() {
        clearTimeout(dropdownTimeout);
    });
    
    dropdownMenu.addEventListener('mouseleave', function() {
        dropdownTimeout = setTimeout(function() {
            dropdownMenu.style.display = 'none';
            // Fermer tous les sous-menus
            document.querySelectorAll('.submenu').forEach(sub => {
                sub.style.display = 'none';
            });
        }, 10000); // 10 secondes
    });
    
    // Gestion des sous-menus
    const hasSubmenuItems = document.querySelectorAll('.has-submenu');
    
    hasSubmenuItems.forEach(item => {
        const submenu = item.querySelector('.submenu');
        
        if (submenu) {
            // Ouvrir le sous-menu
            item.addEventListener('mouseenter', function() {
                clearTimeout(submenuTimeout);
                // Fermer les autres sous-menus
                document.querySelectorAll('.submenu').forEach(sub => {
                    if (sub !== submenu) {
                        sub.style.display = 'none';
                    }
                });
                submenu.style.display = 'block';
            });
            
            // Fermer le sous-menu avec délai de 10 secondes
            item.addEventListener('mouseleave', function() {
                submenuTimeout = setTimeout(function() {
                    submenu.style.display = 'none';
                }, 10000); // 10 secondes
            });
            
            // Maintenir le sous-menu ouvert
            submenu.addEventListener('mouseenter', function() {
                clearTimeout(submenuTimeout);
            });
            
            submenu.addEventListener('mouseleave', function() {
                submenuTimeout = setTimeout(function() {
                    submenu.style.display = 'none';
                }, 10000); // 10 secondes
            });
        }
    });
}

const navDropdown = document.querySelector('.nav-dropdown');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (navDropdown && dropdownMenu && window.innerWidth > 768) {
    // Ouvrir le menu principal
    navDropdown.addEventListener('mouseenter', function() {
        clearTimeout(dropdownTimeout);
        dropdownMenu.style.display = 'block';
    });
    
    // Fermer le menu principal avec délai
    navDropdown.addEventListener('mouseleave', function() {
        dropdownTimeout = setTimeout(function() {
            dropdownMenu.style.display = 'none';
            // Fermer tous les sous-menus
            document.querySelectorAll('.submenu').forEach(sub => {
                sub.style.display = 'none';
            });
        }, 300); // Délai de 300ms
    });
    
    // Maintenir le menu ouvert quand la souris est dessus
    dropdownMenu.addEventListener('mouseenter', function() {
        clearTimeout(dropdownTimeout);
    });
    
    dropdownMenu.addEventListener('mouseleave', function() {
        dropdownTimeout = setTimeout(function() {
            dropdownMenu.style.display = 'none';
            // Fermer tous les sous-menus
            document.querySelectorAll('.submenu').forEach(sub => {
                sub.style.display = 'none';
            });
        }, 300);
    });
    
    // Gestion des sous-menus
    const hasSubmenuItems = document.querySelectorAll('.has-submenu');
    
    hasSubmenuItems.forEach(item => {
        const submenu = item.querySelector('.submenu');
        
        if (submenu) {
            // Ouvrir le sous-menu
            item.addEventListener('mouseenter', function() {
                clearTimeout(submenuTimeout);
                // Fermer les autres sous-menus
                document.querySelectorAll('.submenu').forEach(sub => {
                    if (sub !== submenu) {
                        sub.style.display = 'none';
                    }
                });
                submenu.style.display = 'block';
            });
            
            // Fermer le sous-menu avec délai
            item.addEventListener('mouseleave', function() {
                submenuTimeout = setTimeout(function() {
                    submenu.style.display = 'none';
                }, 300);
            });
            
            // Maintenir le sous-menu ouvert
            submenu.addEventListener('mouseenter', function() {
                clearTimeout(submenuTimeout);
            });
            
            submenu.addEventListener('mouseleave', function() {
                submenuTimeout = setTimeout(function() {
                    submenu.style.display = 'none';
                }, 300);
            });
        }
    });
}