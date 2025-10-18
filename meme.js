const templateSelect = document.getElementById('template');
const uploadInput = document.getElementById('upload');
const captionInput = document.getElementById('caption');
const memeGallery = document.getElementById('memeGallery');
const addMemeBtn = document.getElementById('addMemeBtn');

addMemeBtn.addEventListener('click', () => {
  let imgUrl = templateSelect.value; 
  const caption = captionInput.value.trim();

  if (!caption) {
    alert('Please enter a caption!');
    return;
  }

  if (uploadInput.files && uploadInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      createMeme(e.target.result, caption);
    }
    reader.readAsDataURL(uploadInput.files[0]);
  } else {
    createMeme(imgUrl, caption);
  }

  captionInput.value = '';
  uploadInput.value = '';
});

function createMeme(imgUrl, caption) {
  const memeDiv = document.createElement('div');
  memeDiv.className = 'meme';
  memeDiv.innerHTML = `
    <img src="${imgUrl}" alt="Meme Template">
    <div class="caption">${caption}</div>
    <div class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;
  memeGallery.appendChild(memeDiv);

  memeDiv.querySelector('.edit-btn').addEventListener('click', () => {
    const newCaption = prompt('Enter new caption:', memeDiv.querySelector('.caption').textContent);
    if (newCaption !== null && newCaption.trim() !== '') {
      memeDiv.querySelector('.caption').textContent = newCaption.trim();
    }
  });

  memeDiv.querySelector('.delete-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to delete this meme?')) {
      memeDiv.remove();
    }
  });
}