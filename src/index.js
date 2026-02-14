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
        description.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc dictum, magna sed dictum luctus, justo diam facilisis odio, id rhoncus nibh est ac orci. Integer fringilla nec ligula et varius. Nulla facilisi. Fusce dui magna, maximus vel ornare eu, luctus et massa. Duis interdum rutrum quam, vel ullamcorper nulla euismod sit amet. Sed et sem convallis, mattis risus nec, bibendum arcu. Curabitur in efficitur eros. Nulla luctus nunc in nisi posuere, ac mattis lorem sollicitudin. Aliquam erat volutpat. Nam congue neque quis hendrerit pulvinar. Mauris tempor mi sit amet vehicula imperdiet. Morbi vel felis mauris. Sed posuere sapien elit, vel rhoncus augue tincidunt ut. Aliquam placerat suscipit ultrices. Aenean lobortis est elit, ornare interdum ipsum eleifend cursus."

        contentEl.append(heading, description);
    };
    defaultPage();

    // Setting up menu page
    function menuPage() {
        contentEl.replaceChildren();
    };

    // Adding listener to the buttons.
    navEl.addEventListener('click', (e)=> {
        if(e.target.textContent === "About") {
            defaultPage();
        };
        
        if(e.target.textContent === "Menu") {
            alert("Menu page");
        };

        if(e.target.textContent === "Contact") {
            alert("Contact page");
        }
    });

})();
