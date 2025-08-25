import { cardExtsion } from "./news.js";
export function createCard(articles) {
  const newsContiner = document.createElement("div");
  newsContiner.classList.add("news-container");

  articles.forEach((article) => {
    const card = document.createElement("div");
    card.classList.add("news-card");
    const img = document.createElement("img");
    img.src = article.urlToImage;
    img.alt = "img news";

    const author = document.createElement("p");
    author.textContent = article.author;

    const title = document.createElement("h3");
    title.textContent = article.title;

     card.addEventListener("dblclick", ()=> {
        cardExtsion(article);
    });
    

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(author);

    newsContiner.appendChild(card);
  });
  root.appendChild(newsContiner)
}