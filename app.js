let button = document.querySelector(".submit");

function search() {
  let searchbar = document.querySelector(".searchbar");
  let anchor = document.querySelector(".searchanchor");

  let str = "";
  for (let i = 0; i < searchbar.value.length; i++) {
    if (searchbar.value[i] === " ") str += "-";
    else {
      str += searchbar.value[i];
    }
  }
  console.log(str);
  anchor.setAttribute("href", "https://sflix.to/search/" + str);
}
button.addEventListener("click", search);
