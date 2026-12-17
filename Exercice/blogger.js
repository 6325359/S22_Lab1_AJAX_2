// =====================================================================
// S22 Labo 1 : Consommation de l'API Blogger v3 avec jQuery AJAX
// =====================================================================

let apikey = "AIzaSyByJiL407voPRmQyNAYZKWxBC5FuIlBIdQ";
let blogId = "8698899267502010836";
let MAUVAISblogId = "PAS_BON";
let html = "";

$.support.cors = true;

// Exécute le code uniquement une fois que le DOM (la page HTML) est complètement chargé
$(document).ready(function() {
    // -----------------------------------------------------------------
    // ÉTAPE 2 : Utiliser le bon identifiant de blog (blogId) dans l'URL
    // (Remplace MAUVAISblogId par blogId. Pour tester la gestion d'erreur
    //  de l'étape 1, remets temporairement MAUVAISblogId ici.)
    // -----------------------------------------------------------------
    let url = "https://www.googleapis.com/blogger/v3/blogs/" + blogId + "/posts?key=" + apikey;

    // Fonction appelée automatiquement si la requête $.get réussit
    let success = function(data) {
        // Parcourt chaque article (post) contenu dans data.items
        $.each(data.items, function(index, value) {
            // ---------------------------------------------------------
            // ÉTAPE 4 : Convertir la date brute (ISO) en objet Date JS
            // pour pouvoir l'afficher au format local (ex. 2012-08-05)
            // ---------------------------------------------------------
            let publishedDate = new Date(value.published);

            // ---------------------------------------------------------
            // ÉTAPE 3 : Construire le HTML de chaque article avec :
            // - titre cliquable (value.title / value.url)
            // - type de ressource (value.kind, présent dans le corrigé)
            // - auteur cliquable (value.author.displayName / value.author.url)
            // - date de publication formatée (publishedDate.toLocaleDateString())
            // - nombre de réponses (value.replies.totalItems)
            // ---------------------------------------------------------
            html += '<h3><a href="' + value.url + '">' + value.title + '</a></h3>'
                    + value.kind
                    + '<br>Publié par <a href="' + value.author.url + '">' + value.author.displayName + '</a>'
                    + '<br>Date de publication: ' + publishedDate.toLocaleDateString()
                    + '<br>Réponses: ' + value.replies.totalItems;
        });

        // Injecte tout le HTML construit dans le <div id="posts"> de index.html
        $("#posts").html(html);
    };

    // -----------------------------------------------------------------
    // ÉTAPE 1 : Appel AJAX GET décommenté + gestion d'erreur (.fail)
    // Si la requête échoue (ex. mauvais blogId), affiche responseText
    // dans la console du navigateur (F12) et dans une boîte alert().
    // -----------------------------------------------------------------
    $.get(url, null, success).fail(function(error) {
        console.log(error.responseText);
        alert(error.responseText);
    });
});
