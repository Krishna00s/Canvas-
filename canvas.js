const canvas = document.querySelector('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext("2d");
let x = 400;
let y = 400;
let r = 40;

function animate() {
    requestAnimationFrame(animate)
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2, false);
    ctx.strokeStyle = "green";
    ctx.stroke();
    ctx.fillStyle = "transparent";
    ctx.fill()
}
// animate();