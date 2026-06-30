export function loadHomePage() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const homePageHeader = document.createElement('h1');
    const homePageImage = document.createElement('img');
    const homePageParagraph = document.createElement('p');

    homePageHeader.textContent = "This is our restaurant!"
    homePageImage.src = "https://restaurantden.wpenginepowered.com/wp-content/uploads/2017/09/free-stock-food-photography-websites.jpg"
    homePageImage.alt = "Salmon plated with green scallions and sauce"
    homePageParagraph.textContent = "Our A restaurant is a business that prepares and serves food and beverages to customers. Meals are generally served and eaten on the premises, but we also offer take-out and food delivery services. We feature a wide variety of cuisines and service models — ranging from inexpensive fast food to mid priced family meals to high priced luxury items."

    content.append(homePageHeader, homePageImage, homePageParagraph);
};