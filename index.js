const listCollection = document.getElementById("tv-shows-list");
const modal = document.getElementById("editModal");
const closeModalBtn = document.getElementById("closeModal");
const editForm = document.getElementById("editForm");
// const searchInput = document.getElementById("searchInput");

let currentId = null;

if (!modal || !closeModalBtn || !editForm) {
    alert("Edit modal elements not found. Please check id='editModal' and id='editForm'.");
}

async function loadShows() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) {
            throw new Error("Failed to load shows");
        }
        const shows = await res.json();

        allShows = shows;
        renderShows(allShows);
    } catch (err) {
        listCollection.innerHTML =
            `<p class="error">Error loading shows: ${err.message}</p>`;
    }
}

function renderShows(shows) {
    listCollection.innerHTML = "";

    if (!shows || shows.length === 0) {
        listCollection.innerHTML = "<p>No results.</p>";
        return;
    }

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
                const res = await fetch(`${API_URL}/${show.id}`, {
                    method: "DELETE"
                });
                if (!res.ok) {
                    alert("Delete failed.");
                    return;
                }
                loadShows();
            } catch (e) {
                alert("Delete failed.");
            }
        });

        // edit
        const updateBtn = article.querySelector(".update-btn");
        updateBtn.addEventListener("click", () => {
            openEditModal(show);
        });
        listCollection.appendChild(article);
    });
}

function openEditModal(show) {
    if (!modal || !editForm) {
        alert("Modal or form not found.");
        return;
    }

    currentId = show.id;
    editForm.elements["title"].value = show.title || "";
    editForm.elements["creator"].value = show.creator || "";
    editForm.elements["year"].value = show.year || "";
    editForm.elements["rating"].value = show.rating || "";
    editForm.elements["director"].value = show.director || "";
    editForm.elements["seasons"].value = show.seasons || "";
    editForm.elements["actor"].value = Array.isArray(show.actor)
        ? show.actor.join(", ")
        : (show.actor || "");
    editForm.elements["genre"].value = Array.isArray(show.genre)
        ? show.genre.join(", ")
        : (show.genre || "");
    editForm.elements["description"].value = show.description || "";
    editForm.elements["avatar"].value = show.avatar || "";

    modal.style.display = "flex";
}

closeModalBtn?.addEventListener("click", () => {
    modal.style.display = "none";
});


editForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updated = collectShowData(editForm);
    const error = validateShowData(updated);
    if (error) {
        alert(error);
        return;
    }

    try {
        const res = await fetch(`${API_URL}/${currentId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(updated)
        });

        if (!res.ok) {
            alert("Update failed");
            return;
        }

        modal.style.display = "none";
        loadShows();
    } catch (err) {
        alert("Update failed");
    }
});


loadShows();
