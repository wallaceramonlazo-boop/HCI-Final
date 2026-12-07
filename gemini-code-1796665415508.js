document.addEventListener('DOMContentLoaded', () => {
  const views = document.querySelectorAll('.view');
  const navItems = document.querySelectorAll('.nav-item');
  const navCta = document.getElementById('nav-cta');
  const mapGraphic = document.getElementById('interactive-map');

  // Configuración de textos del botón principal según la pantalla
  const viewConfig = {
    inicio: {
      ctaText: 'Ver más',
      nextView: 'mapa',
      navMatch: 'inicio'
    },
    mapa: {
      ctaText: 'Comenzar',
      nextView: 'estacion',
      navMatch: 'mapa'
    },
    estacion: {
      ctaText: 'Continuar',
      nextView: 'inicio',
      navMatch: 'mapa'
    }
  };

  // Función para cambiar de vista
  function switchView(viewName) {
    if (!viewConfig[viewName]) return;

    // Mostrar sección correspondiente
    views.forEach(view => {
      view.classList.toggle('active', view.id === `view-${viewName}`);
    });

    // Actualizar enlace activo en la barra superior
    const activeNav = viewConfig[viewName].navMatch;
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.navigate === activeNav);
    });

    // Actualizar botón CTA de la barra superior
    navCta.textContent = viewConfig[viewName].ctaText;
    navCta.dataset.navigate = viewConfig[viewName].nextView;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Eventos de navegación en botones y enlaces
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-navigate]');
    if (trigger) {
      e.preventDefault();
      switchView(trigger.dataset.navigate);
    }
  });

  // Selección de Destino A / Destino B en la vista Mapa
  const destCards = document.querySelectorAll('.destination-card');
  const midMarker = document.getElementById('mid-marker');

  destCards.forEach(card => {
    card.addEventListener('click', () => {
      destCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      // Cambia ligeramente el punto en el mapa según el destino seleccionado
      if (card.dataset.dest === 'B') {
        midMarker.setAttribute('cx', '380');
        midMarker.setAttribute('cy', '252');
        document.getElementById('summary-data-1').textContent = 'Destino B';
      } else {
        midMarker.setAttribute('cx', '290');
        midMarker.setAttribute('cy', '282');
        document.getElementById('summary-data-1').textContent = 'Destino A';
      }
    });
  });

  // Controles de Zoom en el mapa
  let currentZoom = 1;
  document.getElementById('zoom-in').addEventListener('click', () => {
    if (currentZoom < 1.4) {
      currentZoom = +(currentZoom + 0.1).toFixed(1);
      mapGraphic.style.transform = `scale(${currentZoom})`;
    }
  });

  document.getElementById('zoom-out').addEventListener('click', () => {
    if (currentZoom > 0.8) {
      currentZoom = +(currentZoom - 0.1).toFixed(1);
      mapGraphic.style.transform = `scale(${currentZoom})`;
    }
  });

  // Confirmación en la vista Estación
  const chooseRouteBtn = document.getElementById('btn-choose-route');
  chooseRouteBtn.addEventListener('click', () => {
    chooseRouteBtn.textContent = '¡Ruta Seleccionada!';
    chooseRouteBtn.style.backgroundColor = '#16A34A';
    setTimeout(() => {
      chooseRouteBtn.textContent = 'Elegir Ruta';
      chooseRouteBtn.style.backgroundColor = '';
    }, 2000);
  });
});