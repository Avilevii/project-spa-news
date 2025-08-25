import { fetchNews } from "./news.js";
// פונקציית ליצירת המפה והשליטה על האתר
export function createNav() {
  const nav = document.createElement("nav");
  nav.classList.add("menu");

  const btns = document.createElement("div");
  btns.classList.add("btns");

  const homeBtn = document.createElement("button");
  homeBtn.classList.add("homeNav");
  homeBtn.textContent = "Home";
  homeBtn.onclick = () => {
    console.log("home btn clicked!");
    renderHomePage();
  };

  const newPostBtn = document.createElement("button");
  newPostBtn.classList.add("newpostNav");
  newPostBtn.textContent = "New post";
  newPostBtn.onclick = () => {
    console.log("new post clicked");
  };

  btns.appendChild(homeBtn);
  btns.appendChild(newPostBtn);

  nav.appendChild(btns);
  document.body.prepend(nav);
}

//מעבר מכרטיסייה לדף הבית 
function renderHomePage() {
  document.getElementById("cardNewsId").innerHTML = "";
  fetchNews();
}
