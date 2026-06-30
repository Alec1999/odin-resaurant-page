export function loadMenuPage() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const menuPageHeader = document.createElement('h1');
    const menuPageParagraph = document.createElement('p');

    menuPageHeader.textContent = "The menu goes on this page!"
    menuPageParagraph.textContent = "Our menu is vast, and impressive."

    content.append(menuPageHeader, menuPageParagraph);
};