function imgURL(item){
    const mainImage = document.querySelector("#main-image");
    if(mainImage) {
        mainImage.style.opacity = '0.5';
        setTimeout(() => {
            mainImage.src = item;
            mainImage.style.opacity = '1';
        }, 150);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const sizeElements = document.querySelectorAll('.size li');
    sizeElements.forEach(size => {
        size.addEventListener('click', function() {
            sizeElements.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });
});