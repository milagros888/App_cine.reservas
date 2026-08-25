/**
 * cinePRO - APP DE RESERVA DE ENTRADAS DE CINE
 * Lógica interactiva con Tailwind CSS para Cartelera (HU1), Selección de Horarios (HU2),
 * Control de Entradas y Emisión de Ticket de Cine Digital (HU3).
 */

// Estado de la aplicación
const AppState = {
  selectedMovie: null,
  selectedSchedule: null,
  ticketQuantity: 1,
  activeGenre: "all",
  searchQuery: ""
};

// Formateador de moneda (Pesos)
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(amount);
};

// Generador de código alfanumérico para el comprobante
const generateReservationCode = () => {
  const prefix = "CIN";
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `${prefix}-${randomNum}-${randomLetter}`;
};

// ==========================================================
// 1. RENDERIZADO DE PELÍCULAS (HU1)
// ==========================================================
const renderMovies = () => {
  const moviesGrid = document.getElementById("moviesGrid");
  if (!moviesGrid) return;

  // Filtrado por género y búsqueda por texto
  const filtered = MOVIES_DATA.filter((movie) => {
    const matchesGenre = AppState.activeGenre === "all" || movie.genre.toLowerCase().includes(AppState.activeGenre.toLowerCase());
    const matchesSearch = movie.title.toLowerCase().includes(AppState.searchQuery.toLowerCase()) ||
                          movie.synopsis.toLowerCase().includes(AppState.searchQuery.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  if (filtered.length === 0) {
    moviesGrid.innerHTML = `
      <div class="col-span-full text-center py-12 text-slate-400 bg-dark-900 border border-white/10 rounded-2xl p-8">
        <p class="text-xl font-bold mb-2">🎬 No se encontraron películas</p>
        <p class="text-sm">Prueba buscando con otro término o seleccionando otra categoría.</p>
      </div>
    `;
    return;
  }

  moviesGrid.innerHTML = filtered.map((movie) => {
    const isSelected = AppState.selectedMovie && AppState.selectedMovie.id === movie.id;
    return `
      <article class="movie-card group bg-dark-900 border ${isSelected ? 'border-brand-500 ring-2 ring-brand-500 shadow-glow' : 'border-white/10 hover:border-brand-500/50'} rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer relative hover:-translate-y-1.5 hover:shadow-2xl" data-movie-id="${movie.id}">
        <div class="relative aspect-[2/3] w-full overflow-hidden bg-dark-800">
          <img src="${movie.poster}" alt="Póster de ${movie.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
          <div class="absolute top-3 right-3 bg-dark-950/85 backdrop-blur-md text-amber-400 font-bold text-xs px-2.5 py-1 rounded-md border border-amber-400/30 flex items-center gap-1">
            ★ ${movie.score}
          </div>
          ${isSelected ? `
            <div class="absolute top-3 left-3 bg-brand-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              ✓ Seleccionada
            </div>
          ` : ''}
        </div>
        <div class="p-5 flex flex-col flex-1">
          <span class="text-xs font-semibold text-brand-400 mb-1">${movie.genre}</span>
          <h3 class="font-heading text-lg font-bold text-white mb-2 leading-snug">${movie.title}</h3>
          <div class="flex items-center gap-3 text-xs text-slate-400 mb-3">
            <span>⏱ ${movie.duration}</span>
            <span>🔞 Clasif: ${movie.rating}</span>
          </div>
          <p class="text-xs text-slate-400 line-clamp-3 mb-4 leading-relaxed">${movie.synopsis}</p>
          <div class="mt-auto pt-3 border-t border-white/10 flex items-center justify-between">
            <div>
              <span class="block text-[10px] text-slate-400 uppercase">Desde</span>
              <span class="font-bold text-sm text-white">${formatCurrency(movie.price)}</span>
            </div>
            <button class="btn-select-movie px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${isSelected ? 'bg-brand-500 text-white' : 'bg-dark-800 text-slate-200 group-hover:bg-brand-500 group-hover:text-white'}" type="button" aria-label="Elegir función para ${movie.title}">
              ${isSelected ? 'Seleccionada' : 'Elegir Función'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Eventos de selección para las tarjetas
  document.querySelectorAll(".movie-card").forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-movie-id");
      handleSelectMovie(movieId);
    });
  });
};

// ==========================================================
// 2. SELECCIÓN DE PELÍCULA Y HORARIOS (HU1 & HU2)
// ==========================================================
const handleSelectMovie = (movieId) => {
  const movie = MOVIES_DATA.find((m) => m.id === movieId);
  if (!movie) return;

  AppState.selectedMovie = movie;
  AppState.selectedSchedule = movie.schedules[0] || null;
  AppState.ticketQuantity = 1;

  // Actualizar cartelera visual
  renderMovies();

  // Actualizar panel de reserva
  updateBookingSection();

  // Scroll suave al panel de reserva
  const bookingSection = document.getElementById("bookingSection");
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  showToast(`Película seleccionada: ${movie.title}`);
};

const updateBookingSection = () => {
  const emptyState = document.getElementById("bookingEmptyState");
  const activeContent = document.getElementById("bookingActiveContent");

  if (!AppState.selectedMovie) {
    emptyState.style.display = "block";
    activeContent.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  activeContent.style.display = "grid";

  // Actualizar vista previa de la película seleccionada
  const movie = AppState.selectedMovie;
  document.getElementById("previewPoster").src = movie.poster;
  document.getElementById("previewPoster").alt = movie.title;
  document.getElementById("previewTitle").textContent = movie.title;
  document.getElementById("previewGenre").textContent = movie.genre;
  document.getElementById("previewDuration").textContent = `⏱ ${movie.duration}`;
  document.getElementById("previewRating").textContent = `🔞 ${movie.rating}`;
  document.getElementById("previewHall").textContent = `🎬 ${movie.schedules[0]?.hall || 'Sala Principal'}`;

  // Renderizar píldoras de horarios disponibles (HU2)
  const schedulesContainer = document.getElementById("schedulesGrid");
  schedulesContainer.innerHTML = movie.schedules.map((schedule) => {
    const isSelected = AppState.selectedSchedule && AppState.selectedSchedule.id === schedule.id;
    return `
      <div class="schedule-pill ${isSelected ? 'bg-brand-500/20 border-brand-500 shadow-glow-sm text-white' : 'bg-dark-800 border-white/10 hover:border-brand-500/50 hover:bg-dark-700 text-slate-300'} border rounded-xl p-3 text-center cursor-pointer transition-all flex flex-col gap-0.5" data-schedule-id="${schedule.id}">
        <span class="font-heading font-bold text-base ${isSelected ? 'text-brand-400' : 'text-white'}">${schedule.time} hs</span>
        <span class="text-[11px] font-semibold text-slate-400">${schedule.format}</span>
        <span class="text-[10px] text-slate-400">${schedule.hall}</span>
      </div>
    `;
  }).join("");

  // Añadir eventos a los horarios
  document.querySelectorAll(".schedule-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const scheduleId = pill.getAttribute("data-schedule-id");
      const selected = movie.schedules.find((s) => s.id === scheduleId);
      if (selected) {
        AppState.selectedSchedule = selected;
        updateBookingSection();
        showToast(`Horario seleccionado: ${selected.time} hs (${selected.format})`);
      }
    });
  });

  // Actualizar controles de cantidad y precios (HU3)
  updatePriceAndSummary();
};

// ==========================================================
// 3. CONTROL DE CANTIDAD Y TOTAL (HU3)
// ==========================================================
const updatePriceAndSummary = () => {
  const qtyDisplay = document.getElementById("qtyDisplay");
  const summaryTotal = document.getElementById("summaryTotal");
  const btnDecrease = document.getElementById("btnDecrease");
  const btnConfirm = document.getElementById("btnConfirm");

  if (qtyDisplay) {
    qtyDisplay.textContent = AppState.ticketQuantity;
  }

  if (btnDecrease) {
    btnDecrease.disabled = AppState.ticketQuantity <= 1;
  }

  const unitPrice = AppState.selectedMovie ? AppState.selectedMovie.price : 0;
  const totalPrice = unitPrice * AppState.ticketQuantity;

  if (summaryTotal) {
    summaryTotal.textContent = formatCurrency(totalPrice);
  }

  if (btnConfirm) {
    btnConfirm.disabled = !AppState.selectedMovie || !AppState.selectedSchedule || AppState.ticketQuantity < 1;
  }
};

const handleQuantityChange = (delta) => {
  const newQty = AppState.ticketQuantity + delta;
  if (newQty >= 1 && newQty <= 10) {
    AppState.ticketQuantity = newQty;
    updatePriceAndSummary();
  }
};

// ==========================================================
// 4. CONFIRMACIÓN Y EMISIÓN DE TICKET DIGITAL (HU3)
// ==========================================================
const handleConfirmBooking = () => {
  if (!AppState.selectedMovie || !AppState.selectedSchedule || AppState.ticketQuantity < 1) {
    showToast("Por favor selecciona una película, horario y al menos 1 entrada.", "error");
    return;
  }

  const movie = AppState.selectedMovie;
  const schedule = AppState.selectedSchedule;
  const quantity = AppState.ticketQuantity;
  const total = movie.price * quantity;
  const reservationCode = generateReservationCode();

  // Asignación simulada de butacas
  const rowLetters = ["C", "D", "E", "F", "G"];
  const randomRow = rowLetters[Math.floor(Math.random() * rowLetters.length)];
  const startSeat = Math.floor(1 + Math.random() * 8);
  const seatsList = Array.from({ length: quantity }, (_, i) => `${randomRow}${startSeat + i}`).join(", ");

  // Llenar datos en el Modal del Ticket
  document.getElementById("ticketCode").textContent = reservationCode;
  document.getElementById("ticketBarcodeNum").textContent = reservationCode;
  document.getElementById("ticketPosterMini").src = movie.poster;
  document.getElementById("ticketMovieName").textContent = movie.title;
  document.getElementById("ticketMovieGenre").textContent = `${movie.genre} · ${movie.duration}`;
  document.getElementById("ticketTime").textContent = `${schedule.time} hs`;
  document.getElementById("ticketHall").textContent = schedule.hall;
  document.getElementById("ticketFormat").textContent = schedule.format;
  document.getElementById("ticketSeats").textContent = seatsList;
  document.getElementById("ticketQty").textContent = `${quantity} entrada${quantity > 1 ? 's' : ''}`;
  document.getElementById("ticketTotal").textContent = formatCurrency(total);

  // Abrir Modal
  const modal = document.getElementById("ticketModal");
  if (modal) {
    modal.classList.remove("opacity-0", "pointer-events-none");
    modal.classList.add("opacity-100", "pointer-events-auto");
    const modalCard = modal.querySelector(".modal-card");
    if (modalCard) {
      modalCard.classList.remove("translate-y-6");
      modalCard.classList.add("translate-y-0");
    }
    document.body.style.overflow = "hidden";
  }

  showToast("¡Reserva confirmada en cinePRO con éxito!");
};

const handleCloseModal = () => {
  const modal = document.getElementById("ticketModal");
  if (modal) {
    modal.classList.add("opacity-0", "pointer-events-none");
    modal.classList.remove("opacity-100", "pointer-events-auto");
    const modalCard = modal.querySelector(".modal-card");
    if (modalCard) {
      modalCard.classList.add("translate-y-6");
      modalCard.classList.remove("translate-y-0");
    }
    document.body.style.overflow = "";
  }
};

const handleResetBooking = () => {
  handleCloseModal();
  AppState.selectedMovie = null;
  AppState.selectedSchedule = null;
  AppState.ticketQuantity = 1;

  renderMovies();
  updateBookingSection();

  // Scroll de regreso a la cartelera
  const catalog = document.getElementById("cartelera");
  if (catalog) {
    catalog.scrollIntoView({ behavior: "smooth" });
  }

  showToast("Listo para una nueva reserva en cinePRO");
};

// ==========================================================
// 5. TOAST NOTIFICATIONS
// ==========================================================
const showToast = (message, type = "info") => {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `bg-dark-800 text-white border-l-4 border-brand-500 py-3 px-4 rounded-lg shadow-2xl flex items-center gap-3 text-sm animate-slide-in`;
  toast.innerHTML = `<span>🍿</span> <div>${message}</div>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};

// ==========================================================
// 6. INICIALIZACIÓN
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  // Render inicial de cartelera
  renderMovies();

  // Inicializar estado del panel de reserva
  updateBookingSection();

  // Filtros por categoría
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active", "bg-brand-500", "text-white", "border-brand-500", "shadow-glow-sm");
        b.classList.add("bg-dark-800", "text-slate-300", "border-white/10");
      });
      btn.classList.add("active", "bg-brand-500", "text-white", "border-brand-500", "shadow-glow-sm");
      btn.classList.remove("bg-dark-800", "text-slate-300", "border-white/10");
      
      AppState.activeGenre = btn.getAttribute("data-genre");
      renderMovies();
    });
  });

  // Búsqueda en tiempo real
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      AppState.searchQuery = e.target.value.trim();
      renderMovies();
    });
  }

  // Controles de cantidad
  const btnDecrease = document.getElementById("btnDecrease");
  const btnIncrease = document.getElementById("btnIncrease");
  if (btnDecrease) btnDecrease.addEventListener("click", () => handleQuantityChange(-1));
  if (btnIncrease) btnIncrease.addEventListener("click", () => handleQuantityChange(1));

  // Botón Confirmar Reserva
  const btnConfirm = document.getElementById("btnConfirm");
  if (btnConfirm) {
    btnConfirm.addEventListener("click", handleConfirmBooking);
  }

  // Botón Cambiar Película
  const btnChangeMovie = document.getElementById("btnChangeMovie");
  if (btnChangeMovie) {
    btnChangeMovie.addEventListener("click", () => {
      AppState.selectedMovie = null;
      AppState.selectedSchedule = null;
      renderMovies();
      updateBookingSection();
      document.getElementById("cartelera")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Acciones del Modal de Ticket
  const btnNewBooking = document.getElementById("btnNewBooking");
  if (btnNewBooking) {
    btnNewBooking.addEventListener("click", handleResetBooking);
  }

  const btnPrintTicket = document.getElementById("btnPrintTicket");
  if (btnPrintTicket) {
    btnPrintTicket.addEventListener("click", () => {
      window.print();
    });
  }

  // Cerrar modal al hacer clic en el fondo
  const ticketModal = document.getElementById("ticketModal");
  if (ticketModal) {
    ticketModal.addEventListener("click", (e) => {
      if (e.target === ticketModal) {
        handleCloseModal();
      }
    });
  }
});
