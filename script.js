const cube = document.getElementById('cube');
let isDragging = false;
let mouseX = 0;
let mouseY = 0;
let rotationX = -30;
let rotationY = -45;

// 1. Gerar os 27 cubinhos (3x3x3)
const gap = 70; // Distância entre os centros dos cubinhos (60px largura + 10px lacuna)

for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
            const miniCube = document.createElement('div');
            miniCube.className = 'mini-cube';
            
            // Posiciona cada cubinho no espaço
            const posX = x * gap;
            const posY = y * gap;
            const posZ = z * gap;
            
            miniCube.style.transform = `translate3d(${posX + 120}px, ${posY + 120}px, ${posZ}px)`;

            // Adiciona as 6 faces
            const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
            faces.forEach(faceName => {
                const face = document.createElement('div');
                face.className = `face ${faceName}`;
                miniCube.appendChild(face);
            });

            cube.appendChild(miniCube);
        }
    }
}

// 2. Lógica de Rotação com Mouse
document.addEventListener('mousedown', (e) => {
    isDragging = true;
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - mouseX;
    const deltaY = e.clientY - mouseY;

    rotationY += deltaX * 0.5; // Sensibilidade horizontal
    rotationX -= deltaY * 0.5; // Sensibilidade vertical

    cube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});