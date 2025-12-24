<script>
const slider = document.getElementById("carousel");

function slideLeft() {
    slider.scrollBy({ left: -350, behavior: "smooth" });
}

function slideRight() {
    slider.scrollBy({ left: 350, behavior: "smooth" });
}

// Auto-scroll every 3 sec
setInterval(() => {
    slider.scrollBy({ left: 350, behavior: "smooth" });
}, 3000);


</script>
