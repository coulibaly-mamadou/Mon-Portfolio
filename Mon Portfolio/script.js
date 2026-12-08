// La fonction de traduction
async function changerLangue(langue) {
  try {
    const reponse = await fetch(`${langue}.json`);
    if (!reponse.ok) {
      throw new Error(`Impossible de charger ${langue}.json`);
    }
    const traductions = await reponse.json();

    const elementsATraduire = document.querySelectorAll('[data-i18n]');

    elementsATraduire.forEach(element => {
      const cle = element.getAttribute('data-i18n');
      if (traductions[cle]) {
        element.textContent = traductions[cle];
      }
    });

    localStorage.setItem('langueChoisie', langue);
    
  } catch (erreur) {
    console.error("Erreur lors du chargement des traductions :", erreur);
  }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
  const selectLangue = document.getElementById('lang-select');
  
  if (!selectLangue) return;

  // Écouter le changement de valeur dans la liste
  selectLangue.addEventListener('change', (evenement) => {
    const langueCliquee = evenement.target.value;
    changerLangue(langueCliquee);
  });

  // Au démarrage, vérifier le localStorage ou utiliser 'fr' par défaut
  const langueSauvegardee = localStorage.getItem('langueChoisie') || 'fr';
  
  selectLangue.value = langueSauvegardee;
  changerLangue(langueSauvegardee);
});