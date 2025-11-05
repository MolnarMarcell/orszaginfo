//Adatok lekérése a https://restcountries.com/v3.1/all végpontról.
fetch('https://restcountries.com/v3.1/all')
    .then(response => response.json())
    .then(data => {
        const tableBody = document.getElementById('country-table-body');

        //Zaszloadatok
        data.forEach(country => {
            const sor = document.createElement('tr');
            const orszagnev = document.createElement('td');
            const zaszlo = document.createElement('td');
            const fovaros = document.createElement('td');
            const régió = document.createElement('td');
        });

        //zaszloadatok megjelenitese, hiba eseten uzenet
         const img = document.createElement('img');
            orszagnev.textContent = country.name.common;
            img.src = country.flags.png;
            img.alt = `Flag of ${country.name.common}`;
            img.width = 50;
            zaszlo.appendChild(img);
            fovaros.textContent = country.capital ? country.capital[0] : 'N/A';
            régió.textContent = country.region;
            sor.appendChild(orszagnev);
            sor.appendChild(zaszlo);
            sor.appendChild(fovaros);
            sor.appendChild(régió);
            tableBody.appendChild(sor);
    })
    .catch(error => console.error('Hiba az adatok lekérése során:', error));
    
    //keresomezo funkcio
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
    