function showContent(id, btn) {

    const contents = document.querySelectorAll(".content-box");
    contents.forEach(box => box.classList.remove("active"));

    document.getElementById(id).classList.add("active");

    const buttons = document.querySelectorAll(".nav-btn");
    buttons.forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    document.querySelector(".switch-section").scrollIntoView({
        behavior: "smooth"
    });
}
