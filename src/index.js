import "./styles.css";

(() => {

    // Declaring variables
    const navEl = document.querySelector('nav');
    const contentEl = document.getElementById('content');

    // Setting up default page (about page).
    function defaultPage() {
        contentEl.replaceChildren();
        const heading = document.createElement('h1');
        const description = document.createElement('p');

        heading.textContent = "Welcome to the Restaurant"
        description.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + 
                                  "Nunc dictum, magna sed dictum luctus, justo diam facilisis odio, id rhoncus nibh est ac orci. " + 
                                  "Integer fringilla nec ligula et varius. Nulla facilisi. Fusce dui magna, maximus vel ornare eu, luctus et massa. " + 
                                  "Duis interdum rutrum quam, vel ullamcorper nulla euismod sit amet. " + 
                                  "Sed et sem convallis, mattis risus nec, bibendum arcu. Curabitur in efficitur eros. " + 
                                  "Nulla luctus nunc in nisi posuere, ac mattis lorem sollicitudin. Aliquam erat volutpat. " + 
                                  "Nam congue neque quis hendrerit pulvinar. Mauris tempor mi sit amet vehicula imperdiet. " + 
                                  "Morbi vel felis mauris. Sed posuere sapien elit, vel rhoncus augue tincidunt ut. " + 
                                  "Aliquam placerat suscipit ultrices. Aenean lobortis est elit, ornare interdum ipsum eleifend cursus."

        contentEl.append(heading, description);
    };
    defaultPage();

    // Setting up menu page
    function menuPage() {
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

    function contactPage() {
        contentEl.replaceChildren();

        const contactName = document.createElement('h2');
        const phoneNumber = document.createElement('p');
        contactName.textContent = "John Doe";
        phoneNumber.textContent = "+1 888 888 888";

        contentEl.append(contactName, phoneNumber);
    }

    // Adding listener to the buttons.
    navEl.addEventListener('click', (e)=> {
        if(e.target.textContent === "About") {
            defaultPage();
        };
        
        if(e.target.textContent === "Menu") {
            menuPage();
        };

        if(e.target.textContent === "Contact") {
            contactPage();
        }
    });

})();
