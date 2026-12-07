function playSound(sound) {
  console.log(`/sounds/${sound}`)
  const audio = new Audio(`/sounds/${sound}`);
  if (!audio) return;
  audio.preservesPitch = false;
  audio.playbackRate = Math.random() * (1.1 - 0.9) + 0.9;
  audio.play();
}

/**
 * @param {React.MouseEvent<HTMLImageElement, MouseEvent>} e
 * @param {?string} clss
 * @param {?string} sound
 */
export default function animationOnClick(e, clss, sound) {
  const target = e.currentTarget;
  if (!target || target.classList.contains(clss)) return;

  target.classList.add(clss ?? "spin");
  console.log(e, clss, sound)
  if (sound) playSound(sound);
  setTimeout(() => {
    target.classList.remove(clss);
  }, 2000);
}
