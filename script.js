// Betöltéskor: jelenjen meg a „Betöltés folyamatban…” felirat
window.addEventListener('DOMContentLoaded', function() {
    const loadingMessage = document.getElementById('loading-message');
    const cardsContainer = document.getElementById('country-cards');
    loadingMessage.style.display = 'block';

    fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags')
        .then(response => response.json())
        .then(data => {
            loadingMessage.style.display = 'none';
            cardsContainer.innerHTML = '';
            if (Array.isArray(data)) {
                data.forEach(country => {
                    const card = document.createElement('div');
                    card.className = 'country-card';
                    card.innerHTML = `
                        <img src="${country.flags.png}" alt="Flag of ${country.name.common}" width="80">
                        <h2>${country.name.common}</h2>
                        <p><strong>Főváros:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
                        <p><strong>Régió:</strong> ${country.region}</p>
                    `;
                    cardsContainer.appendChild(card);
                });
            } else {
                loadingMessage.textContent = 'HIBA: Nem megfelelő adat érkezett!';
                loadingMessage.style.display = 'block';
            }
        })
        .catch(error => {
            loadingMessage.textContent = 'HIBA: ' + error.message;
            loadingMessage.style.display = 'block';
        });

    // Keresőmező funkció
    document.getElementById('searchInput').addEventListener('input', function() {
        const filter = this.value.toLowerCase();
        const cards = cardsContainer.getElementsByClassName('country-card');
        Array.from(cards).forEach(card => {
            const countryName = card.querySelector('h2').textContent.toLowerCase();
            card.style.display = countryName.includes(filter) ? '' : 'none';
        });
    });
});

//Betüöltési hiba esetén: jelenjen meg a „HIBA” felirat és a hibaüzenet
window.addEventListener('error', function(event) {
    const loadingMessage = document.getElementById('loading-message');
    loadingMessage.textContent = 'HIBA: ' + event.message;
    loadingMessage.style.display = 'block';
});




