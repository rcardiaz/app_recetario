//recetas, BD
 const recipes = [
        {
            id: 1,
            name: "Pasta",
            time: "20 minutos",
            image: "https://placehold.co/400x300/e7e5e4/333333?text=Italiana",
            ingredients: [
                "2 paquetes de pasta (spaghetti)",
                "1lb de pollo, carne o panceta",
                "2 huevos",
                "1/2lb de queso --",
                "Pimienta negra"
            ],
            instructions: [
                "1. Cocina la pasta en agua con sal.",
                "2. Corta el pollo en trozos y frielo en una sartén con mantequilla hasta que esté crujiente.",
                "3. Escurre la pasta y mézclala con el pollo en la sartén.",
                "4. Retira la sartén del fuego y añade el queso. Revuelve rápidamente y agrega salsa.",
                "5. Sirve inmediatamente."
            ]
        },
        {
            id: 2,
            name: "Sopa de frijole",
            time: "45 minutos",
            image: "https://placehold.co/400x300/fecaca/333333?text=Frijoles",
            ingredients: [
                "2lb de frijoles",
                "1/2 cebolla",
                "2 dientes de ajo",
                "1 chile verde",
        
            ],
            instructions: [
                "1. Liimpia los frijoles.",
                "2. Lavalos bien los frijoles, hechalos en una olla y agrega suficiente aguua",
                "3. Pon la olla al fuego, despues de 30 ó 40 min agrega ajo, cebolla y chile verde",
                "4. Reduce el fuego y cocina a fuego lento por 1 a 2h,  hasta que las frijoles estén blandos.",
                "5. Agrega sal al gusto."
            ]
        },
        {
            id: 3,
            name: "Receta_3",
            time: "15 minutos",
            image: "https://placehold.co/400x300/bfdbfe/333333?text=Receta_3",
            ingredients: [
                "ing1",
                "ing2",
                "ing3",
                
            ],
            instructions: [
                " ..",
                " ..",
                " ..",
                " ..",
                ]
        }
    ];

    // Variables del DOM
    const recipeList = document.getElementById('recipe-list');
    const recipeDetails = document.getElementById('recipe-details');
    const backButton = document.getElementById('back-button');
    const detailsContent = document.getElementById('details-content');
    const mainContent = document.getElementById('main-content');

    // Función para mostrar los detalles de una receta
     const showRecipeDetails = (id) => {
        // Oculta la vista de lista y muestra la de detalles
        recipeList.classList.add('hidden');
        recipeDetails.classList.remove('hidden');
        
        const recipe = recipes.find(r => r.id === id);
         if (!recipe) {
             detailsContent.innerHTML = '<p class="text-red-500">Receta no encontrada.</p>';
             return;
        }





        detailsContent.innerHTML = `
            <img src="${recipe.image}" alt="Imagen de ${recipe.name}" class="rounded-lg mb-6 w-full">
            <h2 class="text-2xl font-bold text-gray-800 mb-2">${recipe.name}</h2>
            <p class="text-sm text-gray-500 mb-6">Tiempo de preparación: ${recipe.time}</p>
            
            <h3 class="font-bold text-gray-700 mb-2">Ingredientes:</h3>
            <ul class="list-disc list-inside text-gray-600 space-y-1 mb-6">
                ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>

            <h3 class="font-bold text-gray-700 mb-2">Instrucciones:</h3>
            <ol class="list-decimal list-inside text-gray-600 space-y-2">
                ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
            </ol>
            `;
            };
     // Función para renderizar la lista de recetas
    const renderRecipeList = () => {
     // Oculta la vista de detalles y muestra la lista principal
     recipeDetails.classList.add('hidden');
     recipeList.classList.remove('hidden');
 
     // Se limpia el contenedor antes de añadir nuevos elementos
         recipeList.innerHTML = '';
         recipes.forEach(recipe => {
       
        const card = document.createElement('div');
        // Añadir el detector de eventos directamente a la tarjeta
         card.addEventListener('click', () => {
        
            showRecipeDetails(recipe.id);
             });
 card.className = 'card';
 card.innerHTML = `
 <img src="${recipe.image}" alt="Imagen de ${recipe.name}" class="rounded-lg mb-4">
 <h2 class="text-xl font-semibold mb-2 text-gray-800">${recipe.name}</h2>
 <p class="text-sm text-gray-500 mb-4">Tiempo de preparación: ${recipe.time}</p>
 <button class="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-full hover:bg-blue-700 transition-colors duration-300">
 Ver Detalles
 </button>
 `;
 recipeList.appendChild(card);
 });
 };

 // Event listener para el botón "Volver"
 backButton.addEventListener('click', renderRecipeList);

// Llamamos a la función para renderizar la lista al cargar la página
 renderRecipeList();