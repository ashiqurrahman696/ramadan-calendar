let monthInput = document.getElementById("month"),
yearInput = document.getElementById("year"),
submitBtn = document.getElementById("submit-btn"),
sehriIftarData = document.getElementById("sehri-iftar-data");

submitBtn.addEventListener("click", () => {
    let month = parseInt(monthInput.value);
    let year = parseInt(yearInput.value);
    if(!month || !year) return;
    renderSehriIftar(month, year);
});

const renderSehriIftar = (month, year) => {
    sehriIftarData.innerHTML = "";
    const settings = {
        async: true,
        crossDomain: true,
        url: `https://global-islamic-prayer-times-qibla-ramadan-api.p.rapidapi.com/data?city=Dhaka&country=Bangladesh&month=${month}&year=${year}`,
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'e403a3caf4mshedeef7e6ebfdd98p1daea7jsn4def0b51f340',
            'x-rapidapi-host': 'global-islamic-prayer-times-qibla-ramadan-api.p.rapidapi.com'
        }
    };

    $.ajax(settings).done(function (response) {
        if (response.ramadan_sehri_iftar.length !== 0) {
            response.ramadan_sehri_iftar.forEach(data => {
                let sehri_ends = data.sehri_ends.split(" ")[0],
                    iftar_starts = data.iftar_starts.split(" ")[0],
                    sehri_hr = parseInt(sehri_ends.split(":")[0]),
                    sehri_min = sehri_ends.split(":")[1],
                    iftar_hr = parseInt(iftar_starts.split(":")[0]),
                    iftar_min = iftar_starts.split(":")[1];
                if (sehri_hr > 12) sehri_hr -= 12;
                if (sehri_hr == 0) sehri_hr = 12;
                if (iftar_hr > 12) iftar_hr -= 12;
                if (iftar_hr == 0) iftar_hr = 12;
                sehriIftarData.innerHTML += `
                    <tr>
                        <td>${data.date}</td>
                        <td>${sehri_hr}:${sehri_min}</td>
                        <td>${iftar_hr}:${iftar_min}</td>
                    </tr>
                `;
            });
        }
        else {
            sehriIftarData.innerHTML += `
                <tr>
                    <td colspan="3">No Sehri & Iftar in this moth</td>
                </tr>
            `;
        }
    });
}