
const openPost = document.getElementById("openPost");
const closePost = document.getElementById("closePost");
const postModal = document.getElementById("postModal");

const postText = document.getElementById("postText");
const publishPost = document.getElementById("publishPost");

const feed = document.querySelector(".feed-column");

// Abrir modal
openPost.addEventListener("click", () => {
    postModal.classList.add("show");
    postText.focus();
});

// Fechar modal
closePost.addEventListener("click", () => {
    postModal.classList.remove("show");
});

// Fechar clicando fora
postModal.addEventListener("click", (event) => {
    if (event.target === postModal) {
        postModal.classList.remove("show");
    }
});

// Publicar
publishPost.addEventListener("click", () => {

    const content = postText.value.trim();

    if (!content) {
        alert("Escreva alguma coisa antes de publicar.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post-card card";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar avatar-gold";
    avatar.textContent = "S";

    const author = document.createElement("div");
    author.className = "post-author";

    const name = document.createElement("strong");
    name.textContent = "SummonerX";

    const time = document.createElement("small");
    time.textContent = "Agora";

    author.append(name, time);
    header.append(avatar, author);

    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    paragraph.style.margin = "15px 0";

    const stats = document.createElement("div");
    stats.className = "post-stats";
    stats.textContent = "0 curtidas";

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const like = document.createElement("button");
    like.textContent = "♡ Curtir";

    const comment = document.createElement("button");
    comment.textContent = "▤ Comentar";

    const share = document.createElement("button");
    share.textContent = "↗ Compartilhar";

    const save = document.createElement("button");
    save.textContent = "▣ Salvar";

    actions.append(like, comment, share, save);

    let likes = 0;

    like.addEventListener("click", () => {
        likes = likes === 0 ? 1 : 0;

        like.classList.toggle("liked", likes === 1);
        like.textContent = likes === 1 ? "♥ Curtido" : "♡ Curtir";
        stats.textContent = `${likes} curtidas`;
    });

    post.append(header, paragraph, stats, actions);

    feed.insertBefore(post, feed.children[1]);

    postText.value = "";
    postModal.classList.remove("show");

});

// Curtida da publicação de exemplo
const likeButton = document.getElementById("likeButton");
const likeCount = document.getElementById("likeCount");

let liked = false;
let initialLikes = 128;

likeButton.addEventListener("click", () => {

    liked = !liked;

    initialLikes += liked ? 1 : -1;

    likeButton.classList.toggle("liked", liked);
    likeButton.textContent = liked ? "♥ Curtido" : "♡ Curtir";

    likeCount.textContent = `${initialLikes} curtidas`;

});

// Duo Finder
const quickMatch = document.getElementById("quickMatch");
const quickMatchStatus = document.getElementById("quickMatchStatus");

quickMatch.addEventListener("change", () => {

    if (quickMatch.checked) {
        quickMatchStatus.textContent =
            "Você está disponível para encontrar um Duo.";

    } else {
        quickMatchStatus.textContent =
            "Você está offline no Duo Finder.";
    }

});

// Menu mobile
const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.querySelector(".left-sidebar");

mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("mobile-open");
});

// Busca visual
const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("keydown", (event) => {

    if (event.key !== "Enter") return;

    const term = globalSearch.value.trim();

    if (!term) return;

    alert(`Busca por "${term}" estará disponível na próxima etapa.`);
});

// Botões de procurar Duo
document.getElementById("joinLobby").addEventListener("click", () => {
    alert("O sistema de busca de parceiros será implementado na próxima etapa.");
});
