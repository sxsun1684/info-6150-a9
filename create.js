const form = document.getElementById("createForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const newShow = collectShowData(form);

    const error = validateShowData(newShow);
    if (error) {
        alert(error);
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(newShow)
        });

        if (!res.ok) {
            alert("Create failed");
            return;
        }

        alert("Created!");
        window.location.href = "index.html";
    } catch (err) {
        alert("Create failed");
    }
});
