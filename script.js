const boton = document.getElementById('btnpoke');
const nombreSpan = document.getElementById('nombre');
const idSpan = document.getElementById('id');
const tiposContainer = document.getElementById('tipos');
const imagenPokemon = document.getElementById('pokemonImagen');

function numeroAleatorio() {
    return Math.floor(Math.random() * 1025) + 1;
}

function obtenerClaseTipo(tipo) {
    const tipos = {
        normal: 'type-normal',
        fire: 'type-fire',
        water: 'type-water',
        electric: 'type-electric',
        grass: 'type-grass',
        ice: 'type-ice',
        fighting: 'type-fighting',
        poison: 'type-poison',
        ground: 'type-ground',
        flying: 'type-flying',
        psychic: 'type-psychic',
        bug: 'type-bug',
        rock: 'type-rock',
        ghost: 'type-ghost',
        dragon: 'type-dragon',
        dark: 'type-dark',
        steel: 'type-steel',
        fairy: 'type-fairy'
    };
    
    return tipos[tipo] || 'type-normal';
}

function mostrarTipos(tipos) {
    tiposContainer.innerHTML = '';
    
    tipos.forEach(tipoInfo => {
        const tipoNombre = tipoInfo.type.name;
        const claseColor = obtenerClaseTipo(tipoNombre);
        
        const badge = document.createElement('span');
        badge.textContent = tipoNombre;
        badge.className = `type-badge ${claseColor}`;
        
        tiposContainer.appendChild(badge);
    });
}

async function obtenerPokemon() {
    try {
        const id = numeroAleatorio();
        
        nombreSpan.textContent = 'Cargando...';
        idSpan.textContent = '#???';
        tiposContainer.innerHTML = '<span class="type-badge">...</span>';
        
        imagenPokemon.src = 'https://via.placeholder.com/200?text=Cargando...';
        imagenPokemon.classList.add('cargando');
        
        const urlImagen = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
        
        imagenPokemon.src = urlImagen;
        
        imagenPokemon.onerror = function() {
            this.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
        };
        
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        
        if (!respuesta.ok) {
            throw new Error('Error al cargar el Pokémon');
        }
        
        const pokemon = await respuesta.json();
        
        imagenPokemon.classList.remove('cargando');
        
        nombreSpan.textContent = pokemon.name;
        idSpan.textContent = `#${pokemon.id.toString().padStart(4, '0')}`;
        
        mostrarTipos(pokemon.types);
        
    } catch (error) {
        console.error('Error:', error);
        nombreSpan.textContent = 'Error 😵';
        idSpan.textContent = '#???';
        tiposContainer.innerHTML = '<span class="type-badge" style="background:#999;">Error</span>';
        imagenPokemon.src = 'https://via.placeholder.com/200?text=Error';
        imagenPokemon.classList.remove('cargando');
    }
}

boton.addEventListener('click', obtenerPokemon);

obtenerPokemon();