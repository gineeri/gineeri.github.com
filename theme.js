// ===== GESTIÓN HÍBRIDA DEL TEMA =====
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  
  if (isDark) {
    setLightMode();
  } else {
    setDarkMode();
  }
}

function setDarkMode() {
  document.documentElement.setAttribute('data-theme', 'dark');
  localStorage.setItem('user-theme', 'dark');
  updateThemeButton('dark');
}

function setLightMode() {
  document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('user-theme', 'light');
  updateThemeButton('light');
}

function updateThemeButton(theme) {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;
  
  if (theme === 'dark') {
    themeToggle.querySelector('.toggle-thumb').style.transform = 'translateX(26px) translateY(-50%)';
    themeToggle.querySelector('.toggle-track').style.backgroundColor = '#454545';
  } else {
    themeToggle.querySelector('.toggle-thumb').style.transform = 'translateX(2px) translateY(-50%)';
    themeToggle.querySelector('.toggle-track').style.backgroundColor = '#ccc';
  }
}

// Aplicar tema al cargar - RESPETA LA CONFIGURACIÓN DEL SISTEMA
function loadTheme() {
  const userTheme = localStorage.getItem('user-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Si el usuario ya eligió un tema, usar esa preferencia
  if (userTheme === 'dark') {
    setDarkMode();
  } else if (userTheme === 'light') {
    setLightMode();
  } else {
    // Si no hay preferencia guardada, seguir la configuración del sistema
    if (systemPrefersDark) {
      setDarkMode();
    } else {
      setLightMode();
    }
  }
}

// Escuchar cambios en la preferencia del sistema (solo si no hay preferencia de usuario)
function watchSystemTheme() {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (e) => {
    const userTheme = localStorage.getItem('user-theme');
    // Solo cambiar si el usuario no ha establecido una preferencia manual
    if (!userTheme) {
      if (e.matches) {
        setDarkMode();
      } else {
        setLightMode();
      }
    }
  });
}

// Cargar tema cuando la página se carga
document.addEventListener('DOMContentLoaded', function() {
  loadTheme();
  watchSystemTheme();
});

// Reset para seguir nuevamente la configuración del sistema
function resetToSystemTheme() {
  localStorage.removeItem('user-theme');
  loadTheme();
}















// Solución nuclear - Reemplazar completamente el comportamiento
document.addEventListener('DOMContentLoaded', function() {
    const dropdownToggles = document.querySelectorAll('#documentaciónDropdown, #acercaDeDropdown');
    
    dropdownToggles.forEach(toggle => {
        // Reemplazar el elemento completo
        const newToggle = toggle.cloneNode(true);
        toggle.parentNode.replaceChild(newToggle, toggle);
        
        newToggle.addEventListener('click', function(e) {
            const dropdownMenu = this.nextElementSibling;
            const isOpen = dropdownMenu.style.display === 'block';
            
            // Ocultar todos los dropdowns
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.display = 'none';
            });
            
            // Mostrar/ocultar este
            if (!isOpen) {
                dropdownMenu.style.display = 'block';
            }
            
            e.preventDefault();
            return false;
        });
    });
});