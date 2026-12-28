// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

// Close the user context menu (a CSS-only checkbox dropdown) when clicking
// outside of it or pressing Escape. Bound on document so Turbo navigation
// does not require re-attaching listeners.
document.addEventListener("click", (event) => {
  const toggle = document.getElementById("dropdown-toggle")
  if (!toggle || !toggle.checked) return

  const menu = toggle.closest(".relative")
  if (menu && menu.contains(event.target)) return

  toggle.checked = false
})

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return

  const toggle = document.getElementById("dropdown-toggle")
  if (toggle) toggle.checked = false
})
