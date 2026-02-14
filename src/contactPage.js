// Setting up contact page
function contactPage(contentEl) {
    contentEl.replaceChildren();

    const contactName = document.createElement('h2');
    const phoneNumber = document.createElement('p');
    contactName.textContent = "John Doe";
    phoneNumber.textContent = "+1 888 888 888";

    contentEl.append(contactName, phoneNumber);
}

export { contactPage };