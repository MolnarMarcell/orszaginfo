// Betöltéskor: jelenjen meg a „Betöltés folyamatban…” felirat
window.addEventListener('DOMContentLoaded', function() {
    const loadingMessage = document.getElementById('loading-message');
    const tableBody = document.getElementById('country-table-body');
    loadingMessage.style.display = 'block';
    
    function betoltesFolyamatban() {
        return loadingMessage.style.display === 'block';
    }

    fetch('https://restcountries.com/v3.1/all')
        .then(response => response.json())
        .then(data => {
            loadingMessage.style.display = 'none';
            // Táblázat feltöltése
            data.forEach(country => {
                const sor = document.createElement('tr');
                const orszagnev = document.createElement('td');
                const zaszlo = document.createElement('td');
                const fovaros = document.createElement('td');
                const regio = document.createElement('td');
                const img = document.createElement('img');
                orszagnev.textContent = country.name.common;
                img.src = country.flags.png;
                img.alt = `Flag of ${country.name.common}`;
                img.width = 50;
                zaszlo.appendChild(img);
                fovaros.textContent = country.capital ? country.capital[0] : 'N/A';
                regio.textContent = country.region;
                sor.appendChild(orszagnev);
                sor.appendChild(zaszlo);
                sor.appendChild(fovaros);
                sor.appendChild(regio);
                tableBody.appendChild(sor);
            });
        })
        .catch(error => {
            loadingMessage.textContent = 'HIBA: ' + error.message;
            loadingMessage.style.display = 'block';
            console.error('Hiba az adatok lekérése során:', error);
        });

    // Keresőmező funkció
    document.getElementById('search-input').addEventListener('input', function() {
        const filter = this.value.toLowerCase();
        const rows = tableBody.getElementsByTagName('tr');
        Array.from(rows).forEach(row => {
            const countryName = row.getElementsByTagName('td')[0].textContent.toLowerCase();
            if (countryName.includes(filter)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });

    // Reszponzív elrendezés
    function adjustLayout() {
        if (window.innerWidth < 600) {
            tableBody.classList.add('responsive');
        } else {
            tableBody.classList.remove('responsive');
        }
    }
    window.addEventListener('resize', adjustLayout);
    adjustLayout();
});

//Betüöltési hiba esetén: jelenjen meg a „HIBA” felirat és a hibaüzenet
window.addEventListener('error', function(event) {
    const loadingMessage = document.getElementById('loading-message');
    loadingMessage.textContent = 'HIBA: ' + event.message;
    loadingMessage.style.display = 'block';
});




