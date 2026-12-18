document.addEventListener("DOMContentLoaded", async () => {

    // Importer le header
    const header = await fetch("components/header.html");
    document.getElementById("header").innerHTML = await header.text();

    // Importer le footer
    const footer = await fetch("components/footer.html");
    document.getElementById("footer").innerHTML = await footer.text();

});