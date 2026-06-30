export function loadAboutPage() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const aboutPageHeader = document.createElement('h1');
    const aboutPageParagraph = document.createElement('p');

    aboutPageHeader.textContent = "This would be our about page, if we had one."
    aboutPageParagraph.textContent = "Unfortunately the health department shut us down, so no more restauraunt"

    content.append(aboutPageHeader, aboutPageParagraph);
};