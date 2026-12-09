document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');

  function toggleLike() {
    const liked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(liked));
    likeButton.setAttribute('aria-pressed', String(liked));
    buttonText.textContent = liked ? 'Unlike' : 'Like';
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
