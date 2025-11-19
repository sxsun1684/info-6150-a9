function collectShowData(form) {
    const title = form.elements["title"].value.trim();
    const creator = form.elements["creator"].value.trim();
    const year = Number(form.elements["year"].value);
    const rating = Number(form.elements["rating"].value);
    const director = form.elements["director"].value.trim();
    const seasons = Number(form.elements["seasons"].value);
    const actorStr = form.elements["actor"].value.trim();
    const genreStr = form.elements["genre"].value.trim();
    const description = form.elements["description"].value.trim();
    const avatar = form.elements["avatar"].value.trim();

    return {
        title,
        creator,
        year,
        rating,
        director,
        seasons,
        actor: actorStr
            ? actorStr.split(",").map(x => x.trim())
            : [],
        genre: genreStr
            ? genreStr.split(",").map(x => x.trim())
            : [],
        description,
        avatar
    };
}

// General verification logic: Create & Update
function validateShowData(data) {
    if (!data.title) return "Title is required.";
    if (!data.creator) return "Creator is required.";
    if (!data.director) return "Director is required.";

    if (isNaN(data.year) || data.year < 1900 || data.year > 2025) {
        return "Year must range from 1900 to 2025.";
    }

    if (isNaN(data.rating) || data.rating < 0 || data.rating > 10) {
        return "Rating must range from 0 to 10.";
    }

    if (isNaN(data.seasons) || data.seasons < 1) {
        return "Seasons must be at least 1.";
    }

    return null;
}
