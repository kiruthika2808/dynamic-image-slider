const images = [
    'images/photo1.jpg',
    'images/photo2.jpeg',
    'images/photo3.jpg'
];

let currentIndex = 0;

const sliderImage = document.getElementById('slider-image');

  // Function to update image
function showImage(index) {
    sliderImage.src = images[index];
}

  // Next Image
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

  // Previous Image
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}

  // Initialize first image
showImage(currentIndex);