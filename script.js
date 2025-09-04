const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menu-btn');

function showMenu() {
    menu.style.display = "flex";
    menu.innerHTML = `<li><button id="close-menu-btn">Close Menu</button></li>
            <li><a href="">Home</a></li>
            <li><a href="">Projects</a></li>
            <li><a href="">Products</a></li>
            <li><a href="">Find me</a></li>`;
    const closeBtn = document.getElementById('close-menu-btn');
    closeBtn.addEventListener('click', () => {
        hideMenu();
    });
}

function hideMenu() {
    menu.style.display ="none";
    menu.innerHTML = '';
}

menuBtn.addEventListener('click', () => {
    showMenu();
});