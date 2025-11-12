import '../css/app.css'

function startApp() {
  console.log("App.js est en cours d'exécution...");

  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

  if (document.body.dataset.listenersAttached === 'true') {
    return;
  }
  document.body.dataset.listenersAttached = 'true';

  async function postAction(url) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': csrfToken || '',
        },
      });
      if (!response.ok) throw new Error(`Erreur serveur: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error("Erreur action asynchrone :", error);
      return null;
    }
  }
  
  async function postJsonAction(url, body) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': csrfToken || '',
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`Erreur serveur: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Erreur action asynchrone JSON :", error);
      return null;
    }
  }


  async function handleLikeClick(likeButton) {
    const tweetId = likeButton.dataset.tweetId;
    if (!tweetId) return;
    const countElement = likeButton.querySelector('[data-like-count]');
    let isLiked = likeButton.classList.contains('text-x-like');
    likeButton.classList.toggle('text-x-like', !isLiked);
    countElement.textContent = parseInt(countElement.textContent || '0', 10) + (!isLiked ? 1 : -1);
    const data = await postAction(`/tweets/${tweetId}/like`);
    if (data) {
      countElement.textContent = data.likesCount;
      likeButton.classList.toggle('text-x-like', data.isLiked);
    }
  }

  async function handleFollowClick(followButton) {
    const userId = followButton.dataset.userId;
    if (!userId) return;
    let isFollowing = followButton.textContent.trim() === 'Abonné';
    followButton.textContent = !isFollowing ? 'Abonné' : 'Suivre';
    const followersCountElement = document.querySelector(`[data-followers-count="${userId}"]`);
    if (followersCountElement) {
      let currentCount = parseInt(followersCountElement.textContent || '0', 10);
      followersCountElement.textContent = !isFollowing ? currentCount + 1 : currentCount - 1;
    }
    const data = await postAction(`/users/${userId}/follow`);
    if (!data) {
      console.error("L'action de suivre/ne plus suivre a échoué.");
      followButton.textContent = isFollowing ? 'Abonné' : 'Suivre';
      if (followersCountElement) {
        let currentCount = parseInt(followersCountElement.textContent || '0', 10);
        followersCountElement.textContent = isFollowing ? currentCount + 1 : currentCount - 1;
      }
    }
  }

  async function handleGrokImprove(grokButton, spinner, textarea) {
    const text = textarea.value;
    if (!text.trim()) {
      alert("Veuillez d'abord écrire quelque chose à améliorer.");
      return;
    }

    grokButton.classList.add('hidden');
    spinner.classList.remove('hidden');

    const data = await postJsonAction('/grok/improve', { text });

    if (data && data.improvedText) {
      textarea.value = data.improvedText;
    } else {
      alert("Désolé, l'amélioration du texte a échoué. Veuillez réessayer.");
    }
    
    spinner.classList.add('hidden');
    grokButton.classList.remove('hidden');
  }

  

  const mediaInput = document.getElementById('media-upload');
  const mediaPreviewContainer = document.getElementById('media-preview-container');
  const mediaPreview = document.getElementById('media-preview');
  const removeMediaPreview = document.getElementById('remove-media-preview');

  if (mediaInput && mediaPreviewContainer && mediaPreview && removeMediaPreview) {
    mediaInput.addEventListener('change', () => {
      const file = mediaInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          mediaPreview.src = e.target.result;
          mediaPreviewContainer.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
      }
    });
    removeMediaPreview.addEventListener('click', () => {
      mediaPreview.src = '';
      mediaInput.value = '';
      mediaPreviewContainer.classList.add('hidden');
    });
  }

  document.body.addEventListener('click', (event) => {
    const likeButton = event.target.closest('[data-like-button]');
    const followButton = event.target.closest('[data-follow-button]');
    const grokButton = event.target.closest('#grok-improve-button');

    if (likeButton) {
      event.preventDefault();
      handleLikeClick(likeButton);
    }

    if (followButton) {
      event.preventDefault();
      handleFollowClick(followButton);
    }

    if (grokButton) {
      event.preventDefault();
      const spinner = document.getElementById('grok-spinner');
      const textarea = document.getElementById('tweet-content');
      if (spinner && textarea) {
          handleGrokImprove(grokButton, spinner, textarea);
      }
    }
  });
}

document.addEventListener('turbo:load', startApp);
startApp();