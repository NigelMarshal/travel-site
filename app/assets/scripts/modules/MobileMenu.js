import $ from 'jquery';

class MobileMenu {
  constructor() {
    this.siteHeader = $(".site-header")
    this.menuIcon = $(".site-header__menu-icon");
    this.menuContent = $(".site-header__menu-content");
    this.menuLinks = $(".primary-nav a");
    this.events();
  }

  events() {
    this.menuIcon.click(this.toggleTheMenu.bind(this));
    this.menuLinks.click(() => this.showTheMenu(false));
    this.siteHeader.on("keydown", this.keyPressHandler.bind(this));
  }

  isOpen() {
    return this.menuIcon.attr("aria-expanded") === "true";
  }

  toggleTheMenu() {
    this.showTheMenu(!this.isOpen());
  }

  showTheMenu(open) {
    this.menuContent.toggleClass("site-header__menu-content--is-visible", open);
    this.siteHeader.toggleClass("site-header--is-expanded", open);
    this.menuIcon.toggleClass("site-header__menu-icon--close-x", open);
    this.menuIcon.attr("aria-expanded", String(open));
  }

  keyPressHandler(e) {
    if (e.key === "Escape" && this.isOpen()) {
      this.showTheMenu(false);
      this.menuIcon.trigger("focus");
    }
  }
}

export default MobileMenu;