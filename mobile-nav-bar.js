class MobileNavBar{
    constructor(nav__bar, nav__lista, nav__Links){
        this.nav__bar = document.querySelector(nav__bar);
        this.nav__lista = document.querySelector(nav__lista);
        this.nav__Links = document.querySelectorAll(nav__Links);
        this.activeClass = "active";
        this.handleClick = this.handleClick.bind(this);
    }
    
    handleClick(){
        c
        this.nav__lista.classList.toggle(this.activeClass)
    }
    addClickEvents(){
        this.nav__bar.addEventListener("click", this.handleClick);   
    }
    init(){
        if(this.nav__bar){
            this.addClickEvents();
        }
        return this;
    }
}

const mobileNavBar = new MobileNavBar(
    ".nav__bar",
    ".nav__lista",
    ".nav__lista li",
);
mobileNavBar.init();