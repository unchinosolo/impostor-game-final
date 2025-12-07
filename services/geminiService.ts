import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// ==========================================
// DICCIONARIO OFFLINE ROBUSTO
// ==========================================
const OFFLINE_DATA: Record<string, { word: string, emoji: string }[]> = {
  animals: [
    { word: 'León', emoji: '🦁' }, { word: 'Elefante', emoji: '🐘' }, { word: 'Jirafa', emoji: '🦒' },
    { word: 'Pingüino', emoji: '🐧' }, { word: 'Delfín', emoji: '🐬' }, { word: 'Tigre', emoji: '🐯' },
    { word: 'Canguro', emoji: '🦘' }, { word: 'Panda', emoji: '🐼' }, { word: 'Águila', emoji: '🦅' },
    { word: 'Tortuga', emoji: '🐢' }, { word: 'Gato', emoji: '🐱' }, { word: 'Perro', emoji: '🐶' },
    { word: 'Caballo', emoji: '🐎' }, { word: 'Conejo', emoji: '🐇' }, { word: 'Murciélago', emoji: '🦇' },
    { word: 'Ballena', emoji: '🐋' }, { word: 'Tiburón', emoji: '🦈' }, { word: 'Mariposa', emoji: '🦋' },
    { word: 'Oso', emoji: '🐻' }, { word: 'Lobo', emoji: '🐺' }, { word: 'Mono', emoji: '🐒' },
    { word: 'Serpiente', emoji: '🐍' }, { word: 'Cocodrilo', emoji: '🐊' }, { word: 'Koala', emoji: '🐨' },
    { word: 'Rana', emoji: '🐸' }, { word: 'Pulpo', emoji: '🐙' }, { word: 'Abeja', emoji: '🐝' }
  ],
  countries: [
    { word: 'México', emoji: '🇲🇽' }, { word: 'España', emoji: '🇪🇸' }, { word: 'Argentina', emoji: '🇦🇷' },
    { word: 'Japón', emoji: '🇯🇵' }, { word: 'Brasil', emoji: '🇧🇷' }, { word: 'Francia', emoji: '🇫🇷' },
    { word: 'Italia', emoji: '🇮🇹' }, { word: 'Estados Unidos', emoji: '🇺🇸' }, { word: 'Canadá', emoji: '🇨🇦' },
    { word: 'Alemania', emoji: '🇩🇪' }, { word: 'China', emoji: '🇨🇳' }, { word: 'Australia', emoji: '🇦🇺' },
    { word: 'Reino Unido', emoji: '🇬🇧' }, { word: 'Rusia', emoji: '🇷🇺' }, { word: 'India', emoji: '🇮🇳' },
    { word: 'Colombia', emoji: '🇨🇴' }, { word: 'Perú', emoji: '🇵🇪' }, { word: 'Chile', emoji: '🇨🇱' },
    { word: 'Egipto', emoji: '🇪🇬' }, { word: 'Sudáfrica', emoji: '🇿🇦' }, { word: 'Corea del Sur', emoji: '🇰🇷' },
    { word: 'Grecia', emoji: '🇬🇷' }, { word: 'Portugal', emoji: '🇵🇹' }, { word: 'Suecia', emoji: '🇸🇪' }
  ],
  capitals: [
    { word: 'París', emoji: '🇫🇷' }, { word: 'Madrid', emoji: '🇪🇸' }, { word: 'Tokio', emoji: '🇯🇵' },
    { word: 'Buenos Aires', emoji: '🇦🇷' }, { word: 'Londres', emoji: '🇬🇧' }, { word: 'Roma', emoji: '🇮🇹' },
    { word: 'Berlín', emoji: '🇩🇪' }, { word: 'Moscú', emoji: '🇷🇺' }, { word: 'Pekín', emoji: '🇨🇳' },
    { word: 'Washington D.C.', emoji: '🇺🇸' }, { word: 'Ciudad de México', emoji: '🇲🇽' }, { word: 'Brasilia', emoji: '🇧🇷' },
    { word: 'Bogotá', emoji: '🇨🇴' }, { word: 'Lima', emoji: '🇵🇪' }, { word: 'Santiago', emoji: '🇨🇱' },
    { word: 'El Cairo', emoji: '🇪🇬' }, { word: 'Canberra', emoji: '🇦🇺' }, { word: 'Ottawa', emoji: '🇨🇦' },
    { word: 'Seúl', emoji: '🇰🇷' }, { word: 'Ámsterdam', emoji: '🇳🇱' }, { word: 'Atenas', emoji: '🇬🇷' }
  ],
  football: [
    { word: 'Lionel Messi', emoji: '🇦🇷' }, { word: 'Cristiano Ronaldo', emoji: '🇵🇹' }, { word: 'Neymar', emoji: '🇧🇷' },
    { word: 'Mbappé', emoji: '🇫🇷' }, { word: 'Maradona', emoji: '🔟' }, { word: 'Pelé', emoji: '👑' },
    { word: 'Ronaldinho', emoji: '🤙' }, { word: 'Zidane', emoji: '🇫🇷' }, { word: 'Haaland', emoji: '🤖' },
    { word: 'Vinícius Jr', emoji: '🕺' }, { word: 'Benzema', emoji: '🇫🇷' }, { word: 'Modrić', emoji: '🇭🇷' },
    { word: 'Lewandowski', emoji: '🇵🇱' }, { word: 'De Bruyne', emoji: '🇧🇪' }, { word: 'Salah', emoji: '🇪🇬' },
    { word: 'Sergio Ramos', emoji: '🇪🇸' }, { word: 'Iniesta', emoji: '🇪🇸' }, { word: 'Xavi', emoji: '🇪🇸' },
    { word: 'Bellingham', emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }, { word: 'Harry Kane', emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }, { word: 'Courtois', emoji: '👐' },
    { word: 'Suárez', emoji: '🇺🇾' }, { word: 'Agüero', emoji: '🇦🇷' }, { word: 'Casillas', emoji: '🧤' }
  ],
  food: [
    { word: 'Pizza', emoji: '🍕' }, { word: 'Hamburguesa', emoji: '🍔' }, { word: 'Sushi', emoji: '🍣' },
    { word: 'Tacos', emoji: '🌮' }, { word: 'Paella', emoji: '🥘' }, { word: 'Helado', emoji: '🍦' },
    { word: 'Chocolate', emoji: '🍫' }, { word: 'Ensalada', emoji: '🥗' }, { word: 'Pasta', emoji: '🍝' },
    { word: 'Queso', emoji: '🧀' }, { word: 'Pan', emoji: '🥖' }, { word: 'Huevo', emoji: '🍳' },
    { word: 'Pollo Frito', emoji: '🍗' }, { word: 'Papas Fritas', emoji: '🍟' }, { word: 'Hot Dog', emoji: '🌭' },
    { word: 'Sandwich', emoji: '🥪' }, { word: 'Pastel', emoji: '🎂' }, { word: 'Galleta', emoji: '🍪' },
    { word: 'Manzana', emoji: '🍎' }, { word: 'Plátano', emoji: '🍌' }, { word: 'Uvas', emoji: '🍇' },
    { word: 'Café', emoji: '☕' }, { word: 'Cerveza', emoji: '🍺' }, { word: 'Vino', emoji: '🍷' },
    { word: 'Arroz', emoji: '🍚' }, { word: 'Sopa', emoji: '🍜' }, { word: 'Donas', emoji: '🍩' }
  ],
  jobs: [
    { word: 'Médico', emoji: '👨‍⚕️' }, { word: 'Profesor', emoji: '👨‍🏫' }, { word: 'Policía', emoji: '👮' },
    { word: 'Bombero', emoji: '👨‍🚒' }, { word: 'Astronauta', emoji: '👨‍🚀' }, { word: 'Cocinero', emoji: '👨‍🍳' },
    { word: 'Programador', emoji: '💻' }, { word: 'Pintor', emoji: '🎨' }, { word: 'Mecánico', emoji: '🔧' },
    { word: 'Abogado', emoji: '⚖️' }, { word: 'Granjero', emoji: '👨‍🌾' }, { word: 'Piloto', emoji: '✈️' },
    { word: 'Científico', emoji: '🧪' }, { word: 'Dentista', emoji: '🦷' }, { word: 'Veterinario', emoji: '🐶' },
    { word: 'Arquitecto', emoji: '📐' }, { word: 'Músico', emoji: '🎵' }, { word: 'Actor', emoji: '🎭' },
    { word: 'Soldado', emoji: '🪖' }, { word: 'Carpintero', emoji: '🪚' }, { word: 'Juez', emoji: '🔨' },
    { word: 'Cantante', emoji: '🎤' }, { word: 'Payaso', emoji: '🤡' }, { word: 'Detective', emoji: '🕵️' }
  ],
  brands: [
    { word: 'Apple', emoji: '🍎' }, { word: 'Samsung', emoji: '📱' }, { word: 'Nike', emoji: '👟' },
    { word: 'Coca-Cola', emoji: '🥤' }, { word: 'McDonalds', emoji: '🍔' }, { word: 'Google', emoji: '🔍' },
    { word: 'Amazon', emoji: '📦' }, { word: 'Tesla', emoji: '🚗' }, { word: 'Disney', emoji: '🏰' },
    { word: 'Netflix', emoji: '🎬' }, { word: 'Adidas', emoji: '👟' }, { word: 'Microsoft', emoji: '💻' },
    { word: 'Pepsi', emoji: '🥤' }, { word: 'Starbucks', emoji: '☕' }, { word: 'Ferrari', emoji: '🏎️' },
    { word: 'PlayStation', emoji: '🎮' }, { word: 'YouTube', emoji: '▶️' }, { word: 'Lego', emoji: '🧱' },
    { word: 'Zara', emoji: '👗' }, { word: 'IKEA', emoji: '🪑' }, { word: 'Spotify', emoji: '🎧' }
  ],
  games: [
    { word: 'Monopoly', emoji: '🎩' }, { word: 'Roblox', emoji: '🟥' }, { word: 'Minecraft', emoji: '⛏️' },
    { word: 'TEG', emoji: '🗺️' }, { word: 'Uno', emoji: '🃏' }, { word: 'Ajedrez', emoji: '♟️' },
    { word: 'Fortnite', emoji: '🎮' }, { word: 'Mario Bros', emoji: '🍄' }, { word: 'FIFA', emoji: '⚽' },
    { word: 'Among Us', emoji: '🤫' }, { word: 'GTA', emoji: '🚗' }, { word: 'Call of Duty', emoji: '🔫' },
    { word: 'Tetris', emoji: '🧱' }, { word: 'Pac-Man', emoji: '👻' }, { word: 'Jenga', emoji: '🪵' },
    { word: 'Clash Royale', emoji: '👑' }, { word: 'Truco', emoji: '🃏' }, { word: 'Generala', emoji: '🎲' }
  ],
  objects: [
    { word: 'Silla', emoji: '🪑' }, { word: 'Mesa', emoji: '🪑' }, { word: 'Computadora', emoji: '💻' },
    { word: 'Teléfono', emoji: '📱' }, { word: 'Reloj', emoji: '⌚' }, { word: 'Libro', emoji: '📖' },
    { word: 'Lápiz', emoji: '✏️' }, { word: 'Gafas', emoji: '👓' }, { word: 'Llave', emoji: '🔑' },
    { word: 'Mochila', emoji: '🎒' }, { word: 'Cámara', emoji: '📷' }, { word: 'Guitarra', emoji: '🎸' },
    { word: 'Cuchillo', emoji: '🔪' }, { word: 'Tenedor', emoji: '🍴' }, { word: 'Vaso', emoji: '🥃' },
    { word: 'Botella', emoji: '🍾' }, { word: 'Zapato', emoji: '👞' }, { word: 'Sombrero', emoji: '🎩' },
    { word: 'Televisión', emoji: '📺' }, { word: 'Cama', emoji: '🛏️' }, { word: 'Puerta', emoji: '🚪' },
    { word: 'Espejo', emoji: '🪞' }, { word: 'Tijeras', emoji: '✂️' }, { word: 'Paraguas', emoji: '☂️' }
  ],
  places: [
    { word: 'Playa', emoji: '🏖️' }, { word: 'Montaña', emoji: '🏔️' }, { word: 'Cine', emoji: '🍿' },
    { word: 'Escuela', emoji: '🏫' }, { word: 'Hospital', emoji: '🏥' }, { word: 'Parque', emoji: '🌳' },
    { word: 'Aeropuerto', emoji: '✈️' }, { word: 'Restaurante', emoji: '🍽️' }, { word: 'Biblioteca', emoji: '📚' },
    { word: 'Gimnasio', emoji: '💪' }, { word: 'Supermercado', emoji: '🛒' }, { word: 'Museo', emoji: '🏛️' },
    { word: 'Iglesia', emoji: '⛪' }, { word: 'Estadio', emoji: '🏟️' }, { word: 'Hotel', emoji: '🏨' },
    { word: 'Banco', emoji: '🏦' }, { word: 'Granja', emoji: '🚜' }, { word: 'Zoológico', emoji: '🦁' },
    { word: 'Piscina', emoji: '🏊' }, { word: 'Discoteca', emoji: '🕺' }, { word: 'Cárcel', emoji: '🔒' },
    { word: 'Bosque', emoji: '🌲' }, { word: 'Desierto', emoji: '🌵' }, { word: 'Espacio', emoji: '🌌' }
  ]
};

// Fallbacks genéricos
const GENERIC_FALLBACKS = [
    { word: 'Sol', emoji: '☀️' }, { word: 'Luna', emoji: '🌙' }, { word: 'Agua', emoji: '💧' },
    { word: 'Fuego', emoji: '🔥' }, { word: 'Música', emoji: '🎵' }, { word: 'Amor', emoji: '❤️' },
    { word: 'Tiempo', emoji: '⏳' }, { word: 'Dinero', emoji: '💵' }, { word: 'Internet', emoji: '🌐' }
];

export const generateSecretWord = async (category: string): Promise<{ word: string, emoji: string }> => {
  try {
    let extraInstruction = "";
    
    // Instrucciones específicas por categoría
    if (category === 'countries') {
       extraInstruction = "IMPORTANTE: Como la categoría es 'Países', el emoji DEBE ser la bandera oficial del país generado.";
    } else if (category === 'capitals') {
        extraInstruction = "IMPORTANTE: La categoría es 'Capitales'. Genera el nombre de una Ciudad Capital de un país (ej: París, Tokio, Buenos Aires). El emoji debe ser la BANDERA del país al que pertenece o algo muy representativo.";
    } else if (category === 'football') {
        extraInstruction = "IMPORTANTE: La categoría es 'Futbolistas'. Genera ÚNICAMENTE el nombre de un jugador de fútbol famoso. NO objetos.";
    } else if (category === 'games') {
        extraInstruction = "IMPORTANTE: La categoría es 'Juegos'. Genera nombres de juegos de mesa populares (Monopoly, TEG, Ajedrez) o videojuegos muy famosos (Mario Bros, Minecraft, Roblox, Fortnite).";
    } else if (category === 'brands') {
        extraInstruction = "IMPORTANTE: La categoría es 'Marcas'. Genera marcas globales muy reconocidas (ej: Coca-Cola, Apple, Nike, McDonalds).";
    }

    const prompt = `Genera un sustantivo único, popular y fácil de adivinar relacionado con la categoría: "${category}". 
    Debe ser una instancia específica, no un término amplio.
    El idioma DEBE ser ESPAÑOL.
    También devuelve un solo emoji que represente mejor la palabra.
    ${extraInstruction}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: {
              type: Type.STRING,
              description: "La palabra secreta en Español."
            },
            emoji: {
                type: Type.STRING,
                description: "Un emoji que representa la palabra."
            }
          },
          required: ["word", "emoji"]
        }
      }
    });

    const json = JSON.parse(response.text || '{}');
    if (json.word && json.emoji) {
        return json;
    }
    throw new Error("Invalid API response");
    
  } catch (error) {
    console.error("Gemini API Error (Using Fallback):", error);
    
    // ==========================================
    // LÓGICA DE FALLBACK INTELIGENTE
    // ==========================================
    let selectedList = GENERIC_FALLBACKS;

    if (OFFLINE_DATA[category]) {
        selectedList = OFFLINE_DATA[category];
    } 
    else {
        // Mapeo simple si no hay coincidencia exacta (ej. compatibilidad hacia atrás)
        const lowerCat = category.toLowerCase();
        if (lowerCat.includes('animal')) selectedList = OFFLINE_DATA['animals'];
        else if (lowerCat.includes('pais')) selectedList = OFFLINE_DATA['countries'];
        else if (lowerCat.includes('capital')) selectedList = OFFLINE_DATA['capitals'];
        else if (lowerCat.includes('fut')) selectedList = OFFLINE_DATA['football'];
        else if (lowerCat.includes('comida') || lowerCat.includes('food')) selectedList = OFFLINE_DATA['food'];
        else if (lowerCat.includes('job') || lowerCat.includes('profesion')) selectedList = OFFLINE_DATA['jobs'];
        else if (lowerCat.includes('marca') || lowerCat.includes('brand')) selectedList = OFFLINE_DATA['brands'];
        else if (lowerCat.includes('juego') || lowerCat.includes('game')) selectedList = OFFLINE_DATA['games'];
        else if (lowerCat.includes('objeto')) selectedList = OFFLINE_DATA['objects'];
        else if (lowerCat.includes('lugar')) selectedList = OFFLINE_DATA['places'];
    }

    return selectedList[Math.floor(Math.random() * selectedList.length)];
  }
};