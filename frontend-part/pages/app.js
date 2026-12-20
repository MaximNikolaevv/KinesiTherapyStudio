import page from '../../node_modules/page/page.mjs';
import { render } from '../../node_modules/lit-html/lit-html.js';
import { HomePage } from './HomePage/HomePage.js';
import { AboutUs } from './AboutUs/aboutUs.js';
import { ContactUs } from './ContactUs/ContactUs.js';
import { HowWeWork } from './HowWeWork/HowWeWork.js';
import { Feedbacks } from "./Feedbacks/Feedbacks.js";
import { Services } from "./Services/services.js";



const Main = document.querySelector("main");
Main.id = "root";

const root = document.getElementById("root");


function UpdateCTX(ctx, next) {
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.main-nav__link').forEach((link) => {
        const linkPath = new URL(link.href).pathname.replace(/\/+$/, '') || '/';
        const isCurrent = linkPath === currentPath;

        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    ctx.render = (template) => renderer(template, root);
    next()
}


function renderer(template, root) {
    render(template, root);
    document.body.classList.remove("app-loading");
}


page(UpdateCTX);
page("/", HomePage);
page("/aboutUs", AboutUs);
page("/contactUs", ContactUs);
page("/kak-rabotim", HowWeWork);
page("/Feedbacks", Feedbacks);
page("/Services", Services);

page.start();