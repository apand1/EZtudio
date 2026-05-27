const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
const result = document.querySelector("#result");

async function searchTopic() {

    const search = searchInput.value.trim();

    if (search === "") {
        return;
    }

    result.innerHTML = "<p>Buscando...</p>";

    try {

        const response = await fetch(
            `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(search)}`
        );

        const data = await response.json();

        console.log(data);

        if (data.extract) {

            result.innerHTML = `
            
                <h2>${data.title}</h2>

                <p>${data.extract}</p>

                ${
                    data.thumbnail
                    ? `<img src="${data.thumbnail.source}" 
                            alt="${data.title}"
                            style="width:100%; border-radius:12px; margin-top:20px;">`
                    : ""
                }
            
            `;

        } else {

            result.innerHTML = `
                <h2>No encontrado</h2>
                <p>No se encontró información sobre ese tema.</p>
            `;
        }

    } catch (error) {

        console.log(error);

        result.innerHTML = `
            <h2>Error</h2>
            <p>Ocurrió un error al buscar información.</p>
        `;
    }
}

searchButton.addEventListener("click", searchTopic);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchTopic();
    }

});