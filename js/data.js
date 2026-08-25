/**
 * Catálogo de Películas disponibles en cartelera
 * Cada película cuenta con información completa, formatos de sala, horarios y precio por entrada.
 */
const MOVIES_DATA = [
  {
    id: "m1",
    title: "Duna: Parte Dos",
    genre: "Ciencia Ficción",
    duration: "166 min",
    rating: "+13",
    director: "Denis Villeneuve",
    score: 8.8,
    synopsis: "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia, enfrentándose a una elección entre el amor de su vida y el destino del universo.",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    price: 4200,
    schedules: [
      { id: "s1", time: "16:00", format: "2D Doblada", hall: "Sala 1 (Láser)" },
      { id: "s2", time: "19:15", format: "3D Subtitulada", hall: "Sala IMAX" },
      { id: "s3", time: "22:30", format: "2D Subtitulada", hall: "Sala 1 (Láser)" }
    ]
  },
  {
    id: "m2",
    title: "Spider-Man: A través del Spider-Verso",
    genre: "Animación / Aventura",
    duration: "140 min",
    rating: "ATP",
    director: "Joaquim Dos Santos",
    score: 8.9,
    synopsis: "Miles Morales es catapultado a través del Multiverso, donde se encuentra con un equipo de Spider-People encargados de proteger su existencia frente a una nueva y peligrosa amenaza.",
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1600&q=80",
    price: 3800,
    schedules: [
      { id: "s4", time: "15:30", format: "2D Doblada", hall: "Sala 3" },
      { id: "s5", time: "18:00", format: "3D Doblada", hall: "Sala 2 (XD)" },
      { id: "s6", time: "21:00", format: "2D Subtitulada", hall: "Sala 3" }
    ]
  },
  {
    id: "m3",
    title: "Oppenheimer",
    genre: "Drama / Biografía",
    duration: "180 min",
    rating: "+16",
    director: "Christopher Nolan",
    score: 8.9,
    synopsis: "La historia del científico estadounidense J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica durante el Proyecto Manhattan.",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    price: 4500,
    schedules: [
      { id: "s7", time: "17:00", format: "2D Subtitulada", hall: "Sala 4 (Dolby)" },
      { id: "s8", time: "20:45", format: "2D Subtitulada", hall: "Sala IMAX" }
    ]
  },
  {
    id: "m4",
    title: "Intensa-Mente 2",
    genre: "Animación / Familiar",
    duration: "96 min",
    rating: "ATP",
    director: "Kelsey Mann",
    score: 8.6,
    synopsis: "Riley entra en la adolescencia y el cuartel general de sus emociones sufre una repentina remodelación para dar paso a nuevas emociones inesperadas: Ansiedad, Envidia, Vergüenza y Ennui.",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1600&q=80",
    price: 3600,
    schedules: [
      { id: "s9", time: "14:30", format: "2D Doblada", hall: "Sala 5" },
      { id: "s10", time: "16:45", format: "3D Doblada", hall: "Sala 2 (XD)" },
      { id: "s11", time: "19:00", format: "2D Doblada", hall: "Sala 5" }
    ]
  },
  {
    id: "m5",
    title: "Interstellar (Re-estreno 10° Aniversario)",
    genre: "Ciencia Ficción",
    duration: "169 min",
    rating: "+13",
    director: "Christopher Nolan",
    score: 8.7,
    synopsis: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento por asegurar la supervivencia de la humanidad ante una Tierra al borde del colapso.",
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    price: 4000,
    schedules: [
      { id: "s12", time: "18:30", format: "2D Subtitulada", hall: "Sala IMAX" },
      { id: "s13", time: "22:00", format: "2D Subtitulada", hall: "Sala 4 (Dolby)" }
    ]
  }
];
