/**
 * @param {React.MouseEvent<HTMLImageElement, MouseEvent>} e
 * @param {string} clss
 */
export default function animationOnClick(e, clss = "spin", sound = true) {
  const target = e.currentTarget;
  if (!target || target.classList.contains(clss)) return;

  target.classList.add(clss);
  setTimeout(() => {
    target.classList.remove(clss);
  }, 2000);
}
