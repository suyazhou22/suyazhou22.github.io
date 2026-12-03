let randomPosition = Math.floor(Math.random() * 5);
console.log('Random Position:', randomPosition);

let rasterImg = document.querySelector('#raster-image');
rasterImg.style.position = 'fixed';
rasterImg.style.zIndex ='10';

 if (randomPosition == 0) {
	rasterImg.style.top = '0px';
	rasterImg.style.left = '0px';
} else if (randomPosition == 1) {
	rasterImg.style.top = '0px';
	rasterImg.style.right = '0px';
} else if (randomPosition == 2) {
	rasterImg.style.bottom ='0px';
	rasterImg.style.left = '0px';
} else if (randomPosition == 3) {
	rasterImg.style.bottom ='0px';
	rasterImg.style.right = '0px';
} else if (randomPosition == 4) {
	rasterImg.style.top = '45%'; 
	rasterImg.style.left = '52%';
	rasterImg.style.width = '120px'; 
	rasterImg.style.height = 'auto';
}