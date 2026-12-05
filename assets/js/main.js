/**
 * ADRIANYS ENGINEERING STUDIO (AES) - JAVASCRIPT PRINCIPAL
 * Atención directa: WhatsApp 300 989 2331 | Correo adrianyssaumeth@gmail.com
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. CONFIGURACIÓN DE CONTACTO Y PEDIDOS
  // ==========================================================================
  const STORAGE_KEY_ORDERS = 'aes_orders_data_v2';
  const STORAGE_KEY_PHONE = 'aes_admin_phone_v2';
  const DEFAULT_PHONE = '573009892331';
  const STUDIO_EMAIL = 'adrianyssaumeth@gmail.com';

  const getAdminPhone = () => localStorage.getItem(STORAGE_KEY_PHONE) || DEFAULT_PHONE;
  const setAdminPhone = (phone) => {
    const clean = phone.replace(/[^0-9]/g, '');
    localStorage.setItem(STORAGE_KEY_PHONE, clean || DEFAULT_PHONE);
    return clean || DEFAULT_PHONE;
  };

  const getOrders = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_ORDERS)) || [];
    } catch (e) {
      return [];
    }
  };

  const saveOrders = (orders) => {
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
    updateAdminBadge();
  };

  const addOrder = (order) => {
    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    return order;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const orders = getOrders();
    let updated = false;
    orders.forEach(o => {
      if (o.id === orderId || o.id.replace('#', '') === orderId.replace('#', '')) {
        o.status = newStatus;
        updated = true;
      }
    });
    if (updated) saveOrders(orders);
    return updated;
  };

  // ==========================================================================
  // 2. MENÚ Y NAVEGACIÓN
  // ==========================================================================
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const isOpen = navLinks.classList.contains('mobile-open');
      mobileToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const top = current.offsetTop - 130;
      const height = current.offsetHeight;
      const id = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-link[href*="${id}"]`);
      if (targetNav) {
        if (scrollY > top && scrollY <= top + height) targetNav.classList.add('active');
        else targetNav.classList.remove('active');
      }
    });
  });

  // ==========================================================================
  // 3. CATÁLOGO DE SERVICIOS EN LENGUAJE SENCILLO
  // ==========================================================================
  const URGENT_EXTRA_COP = 50000;

  const servicesCatalog = {
    'paginas-web': {
      title: 'Páginas web y tiendas virtuales',
      icon: 'fa-solid fa-laptop-code',
      tagline: 'Presencia clara y moderna para tu negocio o marca personal',
      desc: 'Escoge el tipo de página web que necesitas:',
      normalDays: 7,
      urgentDays: 2,
      subServices: [
        { id: 'web-sencilla', name: 'Página web sencilla (como Yaira Beauty Brows)', desc: 'Muestra servicios, precios, ubicación y citas por WhatsApp.', priceCOP: 150000 },
        { id: 'web-mini', name: 'Página web para mini emprendimientos', desc: 'Ideal para empezar a mostrar tus productos o servicios en línea.', priceCOP: 300000 },
        { id: 'web-elaborada', name: 'Página web elaborada y con dominio', desc: 'Para empresas, colegios o profesionales con dominio propio.', priceCOP: 500000 },
        { id: 'tienda-pequena', name: 'Tienda virtual pequeña para vender en línea', desc: 'Catálogo con productos, carrito y pedidos en línea.', priceCOP: 600000 }
      ]
    },
    'programas-negocio': {
      title: 'Programas para tu negocio',
      icon: 'fa-solid fa-store',
      tagline: 'Lleva el orden de tus ventas, clientes y citas sin complicaciones',
      desc: 'Elige la herramienta que te ayude a organizar mejor tu negocio:',
      normalDays: 7,
      urgentDays: 2,
      subServices: [
        { id: 'prog-citas', name: 'Sistema de citas y reservas', desc: 'Organiza citas por día y hora fácilmente.', priceCOP: 300000 },
        { id: 'prog-inventario', name: 'Programa de control de inventario', desc: 'Controla entradas, salidas y productos disponibles.', priceCOP: 480000 },
        { id: 'prog-ventas', name: 'Programa de control de ventas y clientes', desc: 'Registra ventas diarias, clientes y ganancias.', priceCOP: 520000 }
      ]
    },
    'publicidad-volantes': {
      title: 'Volantes, logos y tarjetas',
      icon: 'fa-solid fa-bullhorn',
      tagline: 'Diseños claros y bonitos para dar a conocer lo que haces',
      desc: 'Escoge la pieza publicitaria que necesitas:',
      normalDays: 3,
      urgentDays: 1,
      subServices: [
        { id: 'logo', name: 'Diseño de logotipo para marca', desc: 'Logo bonito y en buena calidad.', priceCOP: 80000 },
        { id: 'tarjetas-presentacion', name: 'Tarjetas de presentación', desc: 'Para imprimir o enviar por WhatsApp.', priceCOP: 80000 },
        { id: 'volantes', name: 'Volantes publicitarios (individual y en hoja)', desc: 'Diseño llamativo listo para compartir o imprimir.', priceCOP: 100000 }
      ]
    },
    'redes-sociales': {
      title: 'Diseños para redes sociales',
      icon: 'fa-solid fa-share-nodes',
      tagline: 'Haz que tus redes se vean ordenadas y atraigan más clientes',
      desc: 'Elige lo que necesitas para tus redes sociales (te enviamos cotización según cantidad):',
      normalDays: 3,
      urgentDays: 1,
      subServices: [
        { id: 'pack-redes', name: 'Paquete de publicaciones e historias', desc: 'Diseños listos para subir a Instagram, Facebook y WhatsApp.', priceCOP: 0 },
        { id: 'portadas-redes', name: 'Portadas profesionales y foto de perfil', desc: 'Portadas para Facebook, YouTube o catálogo de WhatsApp.', priceCOP: 0 },
        { id: 'anuncio-promo', name: 'Diseño de promoción o descuento', desc: 'Imagen publicitaria llamativa para anunciar una oferta.', priceCOP: 0 }
      ]
    },
    'invitaciones-eventos': {
      title: 'Invitaciones y tarjetas',
      icon: 'fa-solid fa-calendar-check',
      tagline: 'Tarjetas especiales para compartir fácil por WhatsApp o imprimir',
      desc: 'Selecciona el evento que vas a celebrar:',
      normalDays: 3,
      urgentDays: 1,
      subServices: [
        { id: 'tarjeta-cumple-bautizo', name: 'Tarjeta de cumpleaños, bautizo o baby shower', desc: 'Diseño personalizado para celebraciones familiares.', priceCOP: 100000 },
        { id: 'invitacion-web', name: 'Invitación digital web (como Anny Sofía / Yandeilys)', desc: 'Con música, ubicación GPS y botón de confirmación.', priceCOP: 150000 },
        { id: 'tarjeta-15', name: 'Tarjeta de 15 años personalizada', desc: 'Diseño elegante temático para enviar o imprimir.', priceCOP: 150000 },
        { id: 'tarjeta-boda', name: 'Invitación de matrimonio o grado', desc: 'Diseño especial para bodas o graduaciones.', priceCOP: 150000 }
      ]
    },
    'galaxias-regalos': {
      title: 'Galaxias de aniversario',
      icon: 'fa-solid fa-wand-magic-sparkles',
      tagline: 'Un regalo digital inolvidable con tus nombres y tu canción',
      desc: 'Tu regalo espacial personalizado:',
      normalDays: 2,
      urgentDays: 1,
      subServices: [
        { id: 'galaxia-3d', name: 'Galaxia 3D Interactiva (como Felices 3 Meses)', desc: 'Galaxia con frases, nombres, colores y canción.', priceCOP: 20000 }
      ]
    },
    'presentaciones': {
      title: 'Presentaciones y exposiciones',
      icon: 'fa-solid fa-person-chalkboard',
      tagline: 'Diapositivas bonitas y claras para que te luzcas al exponer',
      desc: 'Escoge el tipo de presentación o material visual:',
      normalDays: 3,
      urgentDays: 1,
      subServices: [
        { id: 'ppt-pro', name: 'Presentación en PowerPoint profesional', desc: 'Diapositivas modernas y claras para exponer.', priceCOP: 20000 },
        { id: 'infografia', name: 'Infografía académica o informativa', desc: 'Resumen visual bonito con datos e íconos.', priceCOP: 20000 }
      ]
    },
    'trabajos-academicos': {
      title: 'Trabajos universitarios',
      icon: 'fa-solid fa-graduation-cap',
      tagline: 'Te ayudamos a organizar y presentar tus trabajos con buena calidad',
      desc: 'Selecciona en qué podemos apoyarte:',
      normalDays: 4,
      urgentDays: 1,
      subServices: [
        { id: 'trabajo-escrito', name: 'Trabajos escritos y documentos académicos', desc: 'Organización, portada, formato y referencias.', priceCOP: 20000 },
        { id: 'mapas-diagramas', name: 'Mapas conceptuales, mentales y diagramas', desc: 'Esquemas explicativos y diagramas UML claros.', priceCOP: 60000 },
        { id: 'proyecto-grado', name: 'Acompañamiento en investigación y proyectos', desc: 'Apoyo en proyectos universitarios y de grado.', priceCOP: 250000 }
      ]
    },
    'hojas-vida': {
      title: 'Hojas de vida y cartas',
      icon: 'fa-solid fa-file-lines',
      tagline: 'Documentos presentables para causar una excelente primera impresión',
      desc: 'Elige el documento que necesitas:',
      normalDays: 2,
      urgentDays: 1,
      subServices: [
        { id: 'carta-laboral', name: 'Carta de presentación laboral', desc: 'Carta bien redactada para acompañar la hoja de vida.', priceCOP: 15000 },
        { id: 'hoja-de-vida', name: 'Hoja de vida moderna y ordenada', desc: 'Diseño limpio en PDF listo para enviar.', priceCOP: 20000 }
      ]
    },
    'proyectos-software': {
      title: 'Proyectos de software',
      icon: 'fa-solid fa-code',
      tagline: 'Hacemos realidad tu proyecto de programación o sistema digital',
      desc: 'Selecciona el tipo de proyecto que necesitas:',
      normalDays: 6,
      urgentDays: 2,
      subServices: [
        { id: 'mantenimiento-ayuda', name: 'Arreglo o mejora de página existente', desc: 'Actualizar textos, fotos o detalles de una web.', priceCOP: 100000 },
        { id: 'base-datos-sencilla', name: 'Base de datos o prototipo inicial', desc: 'Estructura para guardar información del sistema.', priceCOP: 220000 },
        { id: 'proyecto-prog', name: 'Proyecto de programación universitario o personal', desc: 'Desarrollo funcional con explicación sencilla.', priceCOP: 350000 }
      ]
    }
  };

  // ==========================================================================
  // 4. UTILIDADES DE FECHA, MONEDA Y TOAST
  // ==========================================================================
  const calculateEstimatedDate = (daysAhead) => {
    const d = new Date();
    let count = 0;
    while (count < daysAhead) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) count++;
    }
    const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return `${days[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]}`;
  };

  const formatCOP = (num) => '$' + Math.round(num).toLocaleString('es-CO') + ' COP';

  function showToast(message) {
    let toast = document.querySelector('.toast-notice');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-notice';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #00D2FF;"></i> <span>${message}</span>`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
  }

  // ==========================================================================
  // 5. MODAL DE PEDIDO INTERACTIVO (NORMAL vs URGENTE + WHATSAPP + CORREO)
  // ==========================================================================
  const serviceModal = document.getElementById('service-modal');
  const serviceModalClose = document.getElementById('service-modal-close');
  const btnCancelOrder = document.getElementById('btn-cancel-order');
  const modalViewOrder = document.getElementById('modal-view-order');
  const modalViewTracker = document.getElementById('modal-view-tracker');

  const modalServiceIcon = document.getElementById('modal-service-icon');
  const modalServiceTitle = document.getElementById('modal-service-title');
  const modalServiceTagline = document.getElementById('modal-service-tagline');
  const modalServiceDesc = document.getElementById('modal-service-desc');
  const subservicesContainer = document.getElementById('subservices-container');

  const displayNormalTime = document.getElementById('display-normal-time');
  const displayUrgentTime = document.getElementById('display-urgent-time');
  const cardDeliveryNormal = document.getElementById('card-delivery-normal');
  const cardDeliveryUrgent = document.getElementById('card-delivery-urgent');

  const summaryServiceName = document.getElementById('summary-service-name');
  const summaryDeliveryMode = document.getElementById('summary-delivery-mode');
  const summaryEstimatedDate = document.getElementById('summary-estimated-date');
  const summaryBasePrice = document.getElementById('summary-base-price');
  const summaryRowExtra = document.getElementById('summary-row-extra');
  const summaryExtraPrice = document.getElementById('summary-extra-price');
  const summaryTotalPrice = document.getElementById('summary-total-price');

  const orderClientName = document.getElementById('order-client-name');
  const orderClientPhone = document.getElementById('order-client-phone');
  const orderClientEmail = document.getElementById('order-client-email');
  const orderCustomDetails = document.getElementById('order-custom-details');

  const btnConfirmWhatsApp = document.getElementById('btn-confirm-order-whatsapp');
  const btnConfirmEmail = document.getElementById('btn-confirm-order-email');

  const trackOrderId = document.getElementById('track-order-id');
  const trackClientName = document.getElementById('track-client-name');
  const trackServiceName = document.getElementById('track-service-name');
  const trackDeliveryMode = document.getElementById('track-delivery-mode');
  const trackDeliveryDate = document.getElementById('track-delivery-date');
  const trackTotalPrice = document.getElementById('track-total-price');
  const trackStatusPill = document.getElementById('track-status-pill');
  const btnReopenWhatsApp = document.getElementById('btn-reopen-whatsapp');
  const btnCloseTracker = document.getElementById('btn-close-tracker');
  const btnOwnerInstantAccept = document.getElementById('btn-owner-instant-accept');

  let currentServiceKey = 'paginas-web';
  let currentSubService = null;
  let currentDeliveryMode = 'normal';
  let currentActiveOrderId = null;
  let lastWhatsAppUrl = '';

  const updateOrderSummary = () => {
    const data = servicesCatalog[currentServiceKey];
    if (!data || !currentSubService) return;

    const isUrgent = currentDeliveryMode === 'urgente';
    const base = currentSubService.priceCOP;
    const extra = isUrgent ? URGENT_EXTRA_COP : 0;
    const total = base > 0 ? base + extra : 0;
    const days = isUrgent ? data.urgentDays : data.normalDays;

    summaryServiceName.innerText = currentSubService.name;
    summaryDeliveryMode.innerText = isUrgent ? 'Urgente (+$50.000 COP)' : 'Normal (Sin recargo)';
    summaryEstimatedDate.innerText = calculateEstimatedDate(days);
    summaryBasePrice.innerText = base > 0 ? formatCOP(base) : 'Por cotizar';

    if (isUrgent) {
      summaryRowExtra.style.display = 'flex';
      summaryExtraPrice.innerText = '+' + formatCOP(extra);
    } else {
      summaryRowExtra.style.display = 'none';
    }
    summaryTotalPrice.innerText = base > 0
      ? formatCOP(total)
      : (isUrgent ? 'Cotización + $50.000 COP (urgente)' : 'Por cotizar');
  };

  const renderSubServices = (data) => {
    subservicesContainer.innerHTML = '';
    data.subServices.forEach((sub, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'subservice-card' + (idx === 0 ? ' selected' : '');
      card.innerHTML = `
        <h5>${sub.name}</h5>
        <p>${sub.desc}</p>
        <span class="subservice-price">${sub.priceCOP > 0 ? formatCOP(sub.priceCOP) : 'Por cotizar'}</span>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.subservice-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        currentSubService = sub;
        updateOrderSummary();
      });
      subservicesContainer.appendChild(card);
    });
    currentSubService = data.subServices[0];
    updateOrderSummary();
  };

  const openOrderWizard = (key) => {
    const data = servicesCatalog[key] || servicesCatalog['paginas-web'];
    currentServiceKey = key in servicesCatalog ? key : 'paginas-web';
    currentDeliveryMode = 'normal';

    modalServiceIcon.innerHTML = `<i class="${data.icon}"></i>`;
    modalServiceTitle.innerText = data.title;
    modalServiceTagline.innerText = data.tagline;
    modalServiceDesc.innerText = data.desc;

    displayNormalTime.innerText = `${data.normalDays} días aprox.`;
    displayUrgentTime.innerText = `${data.urgentDays} día(s)`;

    cardDeliveryNormal.classList.add('active');
    cardDeliveryUrgent.classList.remove('active');
    const normRadio = cardDeliveryNormal.querySelector('input');
    if (normRadio) normRadio.checked = true;

    renderSubServices(data);

    modalViewTracker.classList.remove('active');
    modalViewOrder.classList.add('active');
    serviceModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeOrderWizard = () => {
    serviceModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('input[name="delivery-mode"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentDeliveryMode = e.target.value;
      if (currentDeliveryMode === 'urgente') {
        cardDeliveryUrgent.classList.add('active');
        cardDeliveryNormal.classList.remove('active');
      } else {
        cardDeliveryNormal.classList.add('active');
        cardDeliveryUrgent.classList.remove('active');
      }
      updateOrderSummary();
    });
  });

  document.querySelectorAll('.payment-method-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.payment-method-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  document.querySelectorAll('.service-card-light').forEach(card => {
    card.addEventListener('click', () => {
      openOrderWizard(card.getAttribute('data-service-key'));
    });
  });

  // Botones de acceso directo desde los ejemplos reales
  const btnWebBusiness = document.querySelector('.btn-select-web-business');
  if (btnWebBusiness) btnWebBusiness.addEventListener('click', () => openOrderWizard('paginas-web'));

  const btnOrderGalaxy = document.querySelector('.btn-order-galaxy');
  if (btnOrderGalaxy) btnOrderGalaxy.addEventListener('click', () => openOrderWizard('galaxias-regalos'));

  const btnOrderInvite = document.querySelector('.btn-order-invite');
  if (btnOrderInvite) btnOrderInvite.addEventListener('click', () => openOrderWizard('invitaciones-eventos'));

  const btnOrderFlyer = document.querySelector('.btn-order-flyer');
  if (btnOrderFlyer) btnOrderFlyer.addEventListener('click', () => openOrderWizard('publicidad-volantes'));

  if (serviceModalClose) serviceModalClose.addEventListener('click', closeOrderWizard);
  if (btnCancelOrder) btnCancelOrder.addEventListener('click', closeOrderWizard);
  if (btnCloseTracker) btnCloseTracker.addEventListener('click', closeOrderWizard);
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) closeOrderWizard();
    });
  }

  const processOrderSubmission = (channel) => {
    const clientName = orderClientName.value.trim();
    const clientPhone = orderClientPhone.value.trim();
    const clientEmail = orderClientEmail.value.trim();
    const customNotes = orderCustomDetails.value.trim();

    if (!clientName) {
      alert('Por favor escribe tu nombre.');
      orderClientName.focus();
      return;
    }
    if (!clientPhone && channel === 'whatsapp') {
      alert('Por favor escribe tu número de WhatsApp.');
      orderClientPhone.focus();
      return;
    }

    const data = servicesCatalog[currentServiceKey];
    const isUrgent = currentDeliveryMode === 'urgente';
    const extraCost = isUrgent ? URGENT_EXTRA_COP : 0;
    const totalAmount = currentSubService.priceCOP > 0 ? currentSubService.priceCOP + extraCost : 0;
    const totalLabel = currentSubService.priceCOP > 0
      ? formatCOP(totalAmount)
      : (isUrgent ? 'Por cotizar + $50.000 COP (urgente)' : 'Por cotizar');
    const targetDateStr = calculateEstimatedDate(isUrgent ? data.urgentDays : data.normalDays);
    const paymentInput = document.querySelector('input[name="payment-method"]:checked');
    const paymentMethod = paymentInput ? paymentInput.value : 'Nequi';

    const orderId = `#AES-${Math.floor(1000 + Math.random() * 9000)}`;
    currentActiveOrderId = orderId;

    addOrder({
      id: orderId,
      createdAt: new Date().toISOString(),
      clientName,
      clientPhone: clientPhone || 'No indicado',
      clientEmail: clientEmail || 'No indicado',
      serviceCategory: data.title,
      subServiceName: currentSubService.name,
      deliveryMode: isUrgent ? 'Urgente (+$50.000 COP)' : 'Normal',
      isUrgent,
      estimatedDeliveryDate: targetDateStr,
      totalFormatted: totalLabel,
      paymentMethod,
      customNotes: customNotes || 'Ninguno',
      status: 'PENDIENTE'
    });

    const plainText =
      `Hola Adrianys Engineering Studio! Quiero solicitar un servicio:\n\n` +
      `Código: ${orderId}\n` +
      `Nombre: ${clientName}\n` +
      `WhatsApp: ${clientPhone || 'No indicado'}\n` +
      `Correo: ${clientEmail || 'No indicado'}\n` +
      `Servicio: ${data.title} - ${currentSubService.name}\n` +
      `Entrega: ${isUrgent ? 'Urgente (+$50.000 COP)' : 'Normal'}\n` +
      `Fecha estimada: ${targetDateStr}\n` +
      `Total: ${totalLabel}\n` +
      `Forma de pago: ${paymentMethod}\n` +
      `Detalles: ${customNotes || 'Sin notas adicionales'}`;

    lastWhatsAppUrl = `https://api.whatsapp.com/send?phone=${getAdminPhone()}&text=${encodeURIComponent(plainText)}`;

    if (channel === 'whatsapp') {
      window.open(lastWhatsAppUrl, '_blank');
      showToast('Abriendo WhatsApp con tu solicitud...');
    } else {
      const subject = `Nueva solicitud ${orderId} - ${currentSubService.name}`;
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`;
      showToast(`Abriendo tu correo para enviar a ${STUDIO_EMAIL}`);
    }

    trackOrderId.innerText = orderId;
    trackClientName.innerText = clientName;
    trackServiceName.innerText = `${data.title} - ${currentSubService.name}`;
    trackDeliveryMode.innerText = isUrgent ? 'Urgente (+$50.000 COP)' : 'Normal';
    trackDeliveryDate.innerText = targetDateStr;
    trackTotalPrice.innerText = totalLabel;
    trackStatusPill.className = 'status-pill-pending';
    trackStatusPill.innerText = '⏳ En espera';

    modalViewOrder.classList.remove('active');
    modalViewTracker.classList.add('active');
  };

  if (btnConfirmWhatsApp) btnConfirmWhatsApp.addEventListener('click', () => processOrderSubmission('whatsapp'));
  if (btnConfirmEmail) btnConfirmEmail.addEventListener('click', () => processOrderSubmission('email'));

  if (btnReopenWhatsApp) {
    btnReopenWhatsApp.addEventListener('click', () => {
      if (lastWhatsAppUrl) window.open(lastWhatsAppUrl, '_blank');
    });
  }

  if (btnOwnerInstantAccept) {
    btnOwnerInstantAccept.addEventListener('click', () => {
      if (currentActiveOrderId) {
        updateOrderStatus(currentActiveOrderId, 'ACEPTADO');
        trackStatusPill.className = 'status-pill-accepted';
        trackStatusPill.innerText = '✅ Aceptado';
        showToast(`Pedido ${currentActiveOrderId} marcado como aceptado.`);
      }
    });
  }

  // ==========================================================================
  // 6. FORMULARIO INFERIOR (WHATSAPP 3009892331 O CORREO adrianyssaumeth@gmail.com)
  // ==========================================================================
  const requestForm = document.getElementById('service-request-form');
  const btnWhatsAppSend = document.getElementById('btn-whatsapp-send');

  const getMainFormValues = () => ({
    name: document.getElementById('client-name').value.trim(),
    phone: document.getElementById('client-phone').value.trim(),
    email: document.getElementById('client-email').value.trim(),
    date: document.getElementById('target-date').value,
    service: document.getElementById('service-type').value,
    details: document.getElementById('project-details').value.trim()
  });

  if (btnWhatsAppSend) {
    btnWhatsAppSend.addEventListener('click', () => {
      const v = getMainFormValues();
      if (!v.name) {
        alert('Por favor escribe tu nombre.');
        document.getElementById('client-name').focus();
        return;
      }
      const msg =
        `¡Hola Adrianys Engineering Studio! 😊\n\n` +
        `Mi nombre es: *${v.name}*\n` +
        `Mi teléfono: ${v.phone || 'No indicado'}\n` +
        `Mi correo: ${v.email || 'No indicado'}\n` +
        `Servicio que busco: *${v.service || 'Asesoría general'}*\n` +
        `Para cuándo lo necesito: ${v.date || 'Por acordar'}\n` +
        `Detalles de mi idea: ${v.details || 'Me gustaría recibir información.'}`;

      window.open(`https://api.whatsapp.com/send?phone=${getAdminPhone()}&text=${encodeURIComponent(msg)}`, '_blank');
      showToast('Abriendo WhatsApp para enviarnos tu solicitud...');
    });
  }

  if (requestForm) {
    requestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = getMainFormValues();
      if (!v.name) {
        alert('Por favor escribe tu nombre.');
        return;
      }
      const subject = `Solicitud de servicio - ${v.service || 'Adrianys Engineering Studio'} (${v.name})`;
      const body =
        `Hola Adrianys,\n\n` +
        `Nombre: ${v.name}\n` +
        `WhatsApp / Teléfono: ${v.phone || 'No indicado'}\n` +
        `Correo de respuesta: ${v.email || 'No indicado'}\n` +
        `Servicio que necesito: ${v.service || 'Por definir'}\n` +
        `Fecha deseada: ${v.date || 'Por definir'}\n\n` +
        `Lo que quiero hacer:\n${v.details || 'Quedo atento a tu respuesta.'}`;

      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast(`Abriendo tu correo para enviarlo a ${STUDIO_EMAIL}`);
    });
  }

  // ==========================================================================
  // 7. MODAL DE VISTA EN VIVO DE EJEMPLOS (YAIRA & GALAXIA) Y LIGHTBOX VOLANTES
  // ==========================================================================
  const demoModal = document.getElementById('demo-preview-modal');
  const demoIframe = document.getElementById('demo-modal-iframe');
  const demoTitle = document.getElementById('demo-modal-title');
  const demoNewTab = document.getElementById('demo-modal-newtab');
  const demoClose1 = document.getElementById('demo-modal-close');
  const demoClose2 = document.getElementById('demo-modal-close-btn');

  document.querySelectorAll('.open-demo-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-demo-url');
      const title = btn.getAttribute('data-demo-title');
      demoTitle.innerText = title || 'Vista previa en vivo';
      demoIframe.src = url;
      demoNewTab.href = url;
      demoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeDemoModal = () => {
    demoModal.classList.remove('active');
    demoIframe.src = '';
    document.body.style.overflow = '';
  };

  if (demoClose1) demoClose1.addEventListener('click', closeDemoModal);
  if (demoClose2) demoClose2.addEventListener('click', closeDemoModal);
  if (demoModal) {
    demoModal.addEventListener('click', (e) => {
      if (e.target === demoModal) closeDemoModal();
    });
  }

  // Lightbox para volantes
  const lightboxModal = document.getElementById('image-lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose1 = document.getElementById('lightbox-close');
  const lightboxClose2 = document.getElementById('lightbox-close-btn');

  document.querySelectorAll('.open-lightbox').forEach(btn => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.getAttribute('data-img');
      lightboxCaption.innerText = btn.getAttribute('data-caption') || '';
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (lightboxClose1) lightboxClose1.addEventListener('click', closeLightbox);
  if (lightboxClose2) lightboxClose2.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // ==========================================================================
  // 8. PANEL DE PEDIDOS GUARDADOS (ADMIN)
  // ==========================================================================
  const adminModal = document.getElementById('admin-orders-modal');
  const btnOpenAdmin = document.getElementById('btn-open-admin');
  const adminClose = document.getElementById('admin-modal-close');
  const adminCountBadge = document.getElementById('admin-orders-count');
  const adminOrdersList = document.getElementById('admin-orders-list');
  const adminPhoneInput = document.getElementById('admin-whatsapp-number');
  const btnSavePhone = document.getElementById('btn-save-admin-phone');
  let currentAdminFilter = 'all';

  function updateAdminBadge() {
    const orders = getOrders();
    const pending = orders.filter(o => o.status === 'PENDIENTE').length;
    if (adminCountBadge) adminCountBadge.innerText = pending;
    const cAll = document.getElementById('count-all');
    const cPen = document.getElementById('count-pending');
    const cAcc = document.getElementById('count-accepted');
    if (cAll) cAll.innerText = orders.length;
    if (cPen) cPen.innerText = pending;
    if (cAcc) cAcc.innerText = orders.filter(o => o.status === 'ACEPTADO').length;
  }

  function renderAdminOrdersList() {
    if (!adminOrdersList) return;
    const orders = getOrders();
    updateAdminBadge();

    let filtered = orders;
    if (currentAdminFilter === 'pendiente') filtered = orders.filter(o => o.status === 'PENDIENTE');
    if (currentAdminFilter === 'aceptado') filtered = orders.filter(o => o.status === 'ACEPTADO');

    if (filtered.length === 0) {
      adminOrdersList.innerHTML = `<p style="text-align:center; padding: 2rem; color: var(--text-muted);">Aún no hay pedidos guardados aquí.</p>`;
      return;
    }

    adminOrdersList.innerHTML = '';
    filtered.forEach(o => {
      const isAcc = o.status === 'ACEPTADO';
      const div = document.createElement('div');
      div.className = 'admin-order-card';
      div.innerHTML = `
        <div class="admin-card-top">
          <strong>${o.id} · ${o.clientName}</strong>
          <span class="${isAcc ? 'status-pill-accepted' : 'status-pill-pending'}">${isAcc ? '✅ Aceptado' : '⏳ En espera'}</span>
        </div>
        <div class="admin-card-body">
          <div><strong>Servicio:</strong><br>${o.serviceCategory}<br>${o.subServiceName}</div>
          <div><strong>Entrega:</strong><br>${o.deliveryMode}<br>${o.estimatedDeliveryDate}</div>
          <div><strong>Total y Contacto:</strong><br>${o.totalFormatted}<br>${o.clientPhone}</div>
        </div>
        <div class="admin-card-actions">
          ${!isAcc ? `<button type="button" class="btn-admin-action btn-admin-accept">Aceptar</button>` : ''}
          <button type="button" class="btn-admin-action btn-admin-notify">Responder por WhatsApp</button>
          <button type="button" class="btn-admin-action btn-admin-reject">Borrar</button>
        </div>
      `;

      const bAcc = div.querySelector('.btn-admin-accept');
      if (bAcc) {
        bAcc.addEventListener('click', () => {
          updateOrderStatus(o.id, 'ACEPTADO');
          renderAdminOrdersList();
          showToast(`Pedido ${o.id} aceptado.`);
        });
      }

      div.querySelector('.btn-admin-notify').addEventListener('click', () => {
        const clean = (o.clientPhone || '').replace(/[^0-9]/g, '');
        const txt = `Hola ${o.clientName}, te escribimos de Adrianys Engineering Studio. ¡Tu pedido ${o.id} (${o.subServiceName}) ya fue recibido y confirmado!`;
        window.open(`https://api.whatsapp.com/send?phone=${clean}&text=${encodeURIComponent(txt)}`, '_blank');
      });

      div.querySelector('.btn-admin-reject').addEventListener('click', () => {
        if (confirm(`¿Eliminar el pedido ${o.id}?`)) {
          saveOrders(getOrders().filter(x => x.id !== o.id));
          renderAdminOrdersList();
        }
      });

      adminOrdersList.appendChild(div);
    });
  }

  if (btnOpenAdmin) {
    btnOpenAdmin.addEventListener('click', () => {
      if (adminPhoneInput) adminPhoneInput.value = getAdminPhone();
      renderAdminOrdersList();
      adminModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
  if (adminClose) {
    adminClose.addEventListener('click', () => {
      adminModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  if (adminModal) {
    adminModal.addEventListener('click', (e) => {
      if (e.target === adminModal) {
        adminModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentAdminFilter = tab.getAttribute('data-filter');
      renderAdminOrdersList();
    });
  });

  if (btnSavePhone && adminPhoneInput) {
    btnSavePhone.addEventListener('click', () => {
      adminPhoneInput.value = setAdminPhone(adminPhoneInput.value);
      showToast('Número de WhatsApp actualizado.');
    });
  }

  updateAdminBadge();
});
