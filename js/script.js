
// CLINIC-AUTO MATADI
// Interactions du site

document.addEventListener("DOMContentLoaded", function () {

    // Année automatique dans le pied de page
    const year = document.querySelector("footer p");

    if (year) {
        year.textContent = "© " + new Date().getFullYear() +
            " CLINIC-AUTO MATADI";
    }

    // Gestion du formulaire de rendez-vous
    const form = document.getElementById("appointmentForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const data = new FormData(form);

            const name = data.get("name");
            const phone = data.get("phone");
            const vehicle = data.get("vehicle");
            const plate = data.get("plate") || "Non précisée";
            const service = data.get("service");
            const date = data.get("date");
            const message = data.get("message") || "Aucune précision";

            // Numéro WhatsApp de CLINIC-AUTO à configurer
            const whatsappNumber = "243XXXXXXXXX";

            const text =
                "Bonjour CLINIC-AUTO Matadi,%0A%0A" +
                "*DEMANDE DE RENDEZ-VOUS*%0A" +
                "Nom : " + encodeURIComponent(name) + "%0A" +
                "Téléphone : " + encodeURIComponent(phone) + "%0A" +
                "Véhicule : " + encodeURIComponent(vehicle) + "%0A" +
                "Plaque : " + encodeURIComponent(plate) + "%0A" +
                "Service : " + encodeURIComponent(service) + "%0A" +
                "Date souhaitée : " + encodeURIComponent(date) + "%0A" +
                "Problème : " + encodeURIComponent(message);

            if (whatsappNumber === "243XXXXXXXXX") {
                alert("Le numéro WhatsApp de CLINIC-AUTO doit encore être configuré.");
                return;
            }

            const url = "https://wa.me/" + whatsappNumber + "?text=" + text;

            window.open(url, "_blank");
        });
    }

});
