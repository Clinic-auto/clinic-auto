function send(e){
e.preventDefault();
const plate=$("ml").value.trim().toUpperCase();
$("ml").value=plate;
if(!/^[0-9]{4}[A-Z]{2}[0-9]{2}$/.test(plate)){toast("Plaque invalide. Exemple : 0101AN10");return}
const d=$("md2").value;
if(d<iso(new Date())){toast("Choisissez une date à partir d’aujourd’hui.");return}
const txt=`Bonjour CLINIC-AUTO,

Je me nomme : ${$("mn").value.trim()}. Je souhaite obtenir un rendez-vous : ${d} à ${$("mt").value}.

Mon véhicule de marque : ${$("mv").value.trim()}, enregistré sous la plaque : ${plate}, a besoin de votre intervention concernant : ${$("ms").value}.

En guise de précision : ${$("my").value.trim()||"Aucune"}.

Merci de bien vouloir me faire suite à ce numéro : ${$("mp").value.trim()}.

Cordialement,
${$("mn").value.trim()}`;
go("https://wa.me/"+WA+"?text="+encodeURIComponent(txt));
}
