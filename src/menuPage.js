// Setting up menu page
function menuPage(contentEl) {
    contentEl.replaceChildren();

    // Menu 1
    const menuName1 = document.createElement('h2');
    const menuPrice1 = document.createElement('p');
    const menuDesc1 = document.createElement('p');

    menuName1.textContent = "Nasi Goreng";
    menuPrice1.textContent = "Rp15.000";
    menuDesc1.textContent = "Nasi goreng bla bla bla";

    // Menu 2
    const menuName2 = document.createElement('h2');
    const menuPrice2 = document.createElement('p');
    const menuDesc2 = document.createElement('p');
    
    menuName2.textContent = "Cap Cay";
    menuPrice2.textContent = "Rp10.000";
    menuDesc2.textContent = "Cap Cay bla bla bla";

    // Menu 3
    const menuName3 = document.createElement('h2');
    const menuPrice3 = document.createElement('p');
    const menuDesc3 = document.createElement('p');

    menuName3.textContent = "Udang Goreng Telur Asin";
    menuPrice3.textContent = "Rp30.000";
    menuDesc3.textContent = "Udang Goreng Telur Asin bla bla bla";

    // Grid container for menu
    const gridContainer = document.createElement('div');
    gridContainer.classList.add('menu_container');

    gridContainer.append(
        menuName1, menuPrice1, menuDesc1,
        menuName2, menuPrice2, menuDesc2,
        menuName3, menuPrice3, menuDesc3,
    );

    contentEl.append(gridContainer);
};

export { menuPage };