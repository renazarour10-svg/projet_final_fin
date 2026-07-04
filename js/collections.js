/**
 * =============================================
 * collections.js
 * =============================================
 * 
 * Script spécifique à la page Collections.
 * 
 * Fonctionnalités :
 * - Filtrage des produits par catégorie
 * - Ouverture de WhatsApp avec message pré-rempli
 */

document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    // 1. FILTRES DES COLLECTIONS
    // =============================================
    const filterButtons = document.querySelectorAll('#filters button');
    const cards = document.querySelectorAll('.collection-card');

    // Si on n'est pas sur la page collections, on arrête ici
    if (filterButtons.length === 0 || cards.length === 0) {
        console.log('ℹ️ Aucun filtre détecté sur cette page.');
        return;
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {

            // Retirer la classe active de tous les boutons
            filterButtons.forEach(b => b.classList.remove('active'));

            // Activer le bouton cliqué
            this.classList.add('active');

            // Récupérer la valeur du filtre
            const filterValue = this.getAttribute('data-filter');

            // Filtrer les cartes
            cards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    // Afficher la carte avec animation
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(12px)';

                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    // Cacher la carte
                    card.style.display = 'none';
                }
            });

            console.log(`🔍 Filtre appliqué : ${filterValue}`);
        });
    });


    // =============================================
    // 2. COMPTEUR DE PRODUITS (debug)
    // =============================================
    console.log(`${cards.length} produits disponibles dans les collections.`);

}); // Fin DOMContentLoaded


/**
 * =============================================
 * FONCTION GLOBALE : OUVERTURE WHATSAPP
 * =============================================
 * Appelée depuis les boutons "Commander" dans le HTML.
 * 
 * @param {string} produit - Nom du produit à commander
 * 
 * Exemple d'utilisation dans le HTML :
 * onclick="ouvrirWhatsApp('Antique Bogolan')"
 */
function ouvrirWhatsApp(produit) {
    // ==================== CONFIGURATION ====================
    const numero = '22500000000'; // À remplacer par le vrai numéro de la fondatrice

    const message = `Bonjour 👋 Je souhaite commander le produit suivant : ${produit} (Collection Aliagui Home)`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');

    console.log(`📲 Ouverture WhatsApp pour : ${produit}`);
}