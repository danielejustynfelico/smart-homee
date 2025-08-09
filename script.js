document.addEventListener('DOMContentLoaded', () => {
  // Render Lucide icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Sidebar toggle (mobile)
  const menuBtn = document.querySelector('.menu-btn');
  const sidebar = document.querySelector('.sidebar');
  const menuIcon = document.querySelector('.menu-btn .icon-menu');
  const closeIcon = document.querySelector('.menu-btn .icon-x');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (menuIcon && closeIcon) {
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });
  }

  // Active link highlight
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.sidebar-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if ((href === './' || href === 'index.html') && current === 'index.html') {
      link.classList.add('active');
    } else if (href.endsWith(current)) {
      link.classList.add('active');
    }
  });

  // Contact form handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Terima kasih! Pesan Anda telah diterima. Kami akan segera menghubungi Anda.');
      contactForm.reset();
    });
  }

  // Temperature page logic
  const tempPage = document.getElementById('temperature-page');
  if (tempPage) {
    const el = {
      icon: document.getElementById('temp-icon'),
      value: document.getElementById('temp-value'),
      status: document.getElementById('temp-status'),
      timestamp: document.getElementById('sensor-timestamp'),
      lastUpdated: document.getElementById('last-updated'),
      loading: document.getElementById('temp-loading'),
      error: document.getElementById('temp-error'),
      errorMessage: document.querySelector('#temp-error .error-message'),
      refreshBtn: document.getElementById('refresh-btn')
    };

    const getTemperatureColor = (temp) => {
      if (temp < 20) return 'temp-blue';
      if (temp < 25) return 'temp-green';
      if (temp < 30) return 'temp-yellow';
      if (temp < 35) return 'temp-orange';
      return 'temp-red';
    };

    const getTemperatureStatus = (temp) => {
      if (temp < 20) return 'Dingin';
      if (temp < 25) return 'Sejuk';
      if (temp < 30) return 'Normal';
      if (temp < 35) return 'Hangat';
      return 'Panas';
    };

    const formatTimestamp = (timestamp) => {
      const date = new Date(timestamp);
      return date.toLocaleString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    };

    const fetchTemperatureData = async () => {
      try {
        if (el.loading) el.loading.style.display = 'block';
        if (el.error) el.error.style.display = 'none';

        const response = await fetch('https://danielejustynfelico.pythonanywhere.com/temperature');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        const t = data.temperature;
        const colorClass = getTemperatureColor(t);

        if (el.icon) {
          el.icon.className = `icon-xl ${colorClass}`;
        }
        if (el.value) {
          el.value.className = `h1 ${colorClass}`;
          el.value.textContent = `${t}°${data.unit}`;
        }
        if (el.status) {
          el.status.className = `h3 ${colorClass}`;
          el.status.textContent = getTemperatureStatus(t);
        }
        if (el.timestamp) el.timestamp.textContent = formatTimestamp(data.timestamp);
        if (el.lastUpdated) el.lastUpdated.textContent = new Date().toLocaleTimeString('id-ID');
      } catch (err) {
        if (el.error) {
          el.error.style.display = 'block';
          if (el.errorMessage) el.errorMessage.textContent = err.message || String(err);
        }
      } finally {
        if (el.loading) el.loading.style.display = 'none';
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }
    };

    if (el.refreshBtn) {
      el.refreshBtn.addEventListener('click', fetchTemperatureData);
    }

    fetchTemperatureData();
    setInterval(fetchTemperatureData, 30000);
  }
}); 