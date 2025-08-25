import { API_KEY } from "./env.js";
import { createNav } from "./nav.js";
import { createCard } from "./createCard.js";
const root = document.getElementById("root");

export async function fetchNews() {
  const newsData = localStorage.getItem("newsArticles");
  if (newsData) {
    const articles = JSON.parse(newsData);
    console.log("Data from lochal storeg!");
    createCard(articles);
    return;
  }
  try {
    const res = await fetch(
      `https://newsapi.org/v2/everything?q=tesla&from=2025-07-25&sortBy=publishedAt&apiKey=${API_KEY}`
    );
    const data = await res.json();
    console.log("data", data);

    if (data.articles) {
      localStorage.setItem("newsArticles", JSON.stringify(data.articles));
      createCard(data.articles);
    }
  } catch (err) {
    console.error("error from fetch news", err);
  }
}

export function cardExtsion(article) {
  root.innerHTML = "";

  const expanded = document.createElement("div");
  expanded.setAttribute("id", "cardNewsId");
  expanded.classList.add("expandedCard");

  expanded.innerHTML = `
        <img src="${article.urlToImage}" />
        <h2>${article.title}</h2>
        <p>${article.author}</p>
        <p>${article.description || ""}</p>
        <p>${article.content || ""}</p>
    `;
  root.appendChild(expanded);
}

createNav();

fetchNews();
