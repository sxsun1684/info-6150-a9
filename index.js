const listCollection = document.getElementById("tv-shows-list");


async function loadShows() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) {
            throw new Error("Failed to load shows");
        }
        const shows = await res.json();

        listCollection.innerHTML = "";

        shows.forEach(show => {
            const article = document.createElement("article");
            article.className = "show-item";

            article.innerHTML = `
        <h3>${show.title}</h3>
        <a href="detail.html?id=${show.id}">More Detail...</a>
        <p><strong>Year:</strong> ${show.year}</p>
        <p><strong>Rating:</strong> ${show.rating}</p>
        <p><strong>Seasons:</strong> ${show.seasons}</p>
        <p><strong>Creator:</strong> ${show.creator}</p>
        <p><strong>Director:</strong> ${show.director}</p>
        <p><strong>Actor:</strong> ${Array.isArray(show.actor) ? show.actor.join(", ") : show.actor}</p>
        <p><strong>Type:</strong> ${Array.isArray(show.genre) ? show.genre.join(", ") : show.genre}</p>
        <button class="delete-btn">Delete</button>
        <button class="update-btn">Edit</button>
        `;

            // delete
            const deleteBtn = article.querySelector(".delete-btn");
            deleteBtn.addEventListener("click", async () => {
                const ok = confirm("Are you sure to delete this item?");
                if (!ok) return;

                try {
                    await fetch(`${API_URL}/${show.id}`, {
                        method: "DELETE"
                    });
                    loadShows();
                } catch (e) {
                    alert("Delete failed.");
                }
            });

            // edit: window pops up
            const updateBtn = article.querySelector(".update-btn");
            updateBtn.addEventListener("click", () => {
                openEditModal(show);
            });

            listCollection.appendChild(article);
        });
    } catch (err) {
        listCollection.innerHTML =
            `<p class="error">Error loading shows: ${err.message}</p>`;
    }
}

//mini window
const modal = document.getElementById("editModal");
const closeModalBtn = document.getElementById("closeModal");
const editForm = document.getElementById("editForm");
let currentId = null;

function openEditModal(show) {
    currentId = show.id;

    editForm.title.value = show.title || "";
    editForm.creator.value = show.creator || "";
    editForm.year.value = show.year || "";
    editForm.rating.value = show.rating || "";
    editForm.director.value = show.director || "";
    editForm.seasons.value = show.seasons || "";
    editForm.actor.value = Array.isArray(show.actor) ? show.actor.join(", ") : (show.actor || "");
    editForm.genre.value = Array.isArray(show.genre) ? show.genre.join(", ") : (show.genre || "");
    editForm.description.value = show.description || "";
    editForm.avatar.value = show.avatar || "";

    modal.style.display = "block";
}

closeModalBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

editForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updated = {
        title: editForm.elements["title"].value.trim(),
        creator: editForm.elements["creator"].value.trim(),
        year: Number(editForm.elements["year"].value),
        rating: Number(editForm.elements["rating"].value),
        director: editForm.elements["director"].value.trim(),
        seasons: Number(editForm.elements["seasons"].value),
        actor: editForm.elements["actor"].value
            ? editForm.elements["actor"].value.split(",").map(x => x.trim())
            : [],
        genre: editForm.elements["genre"].value
            ? editForm.elements["genre"].value.split(",").map(x => x.trim())
            : [],
        description: editForm.elements["description"].value.trim(),
        avatar: editForm.elements["avatar"].value.trim()
    };

    try {
        await fetch(`${API_URL}/${currentId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(updated)
        });

        modal.style.display = "none";
        loadShows();
    } catch (err) {
        alert("Update failed");
    }
});

loadShows();
