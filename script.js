let petsData = [
    {
        name: "Max",
        category: "dogs",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCA9GPKfLMAqi66o5q5SLkDyZEPpObcqaU2A&s",
        desc: "A loyal German Shepherd, great guard dog."
    },
    {
        name: "Murka",
        category: "cats",
        img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5",
        desc: "Loves fish and warm milk."
    },
    {
        name: "Baron",
        category: "cats",
        img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
        desc: "A calm cat who loves sleeping in the sun."
    },
    {
        name: "Sunny",
        category: "parrots",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-uLs-bIJiP8DTHEtdzTmZq3O6_CLH763ueg&s",
        desc: "A bright yellow Cockatiel that whistles catchy tunes."
    },
    {
        name: "Coco",
        category: "dogs",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV1RlrbxJfEqwRJACDSVzfUmCqSdrP8QUkYA&s",
        desc: "A friendly, curly-haired poodle."
    },
    {
        name: "Thumper",
        category: "rabbits",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsvqDQNhnLTWprdpjQDpKgc43rU7pDjSxYXw&s",
        desc: "Likes to hop around the garden in the evenings."
    },
    {
        name: "Rex",
        category: "dogs",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQshcDYQPTnlufRVdrYtkJakFSYMgOBcrcNTg&s",
        desc: "Very active dog, loves playing fetch."
    },
    {
        name: "Kesha",
        category: "parrots",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaBrHqiPbTqwpEx-vQN-8hVQg4OZacc9Tuiw&s",
        desc: "My best friend for the past 2 years."
    },
    {
        name: "Rocky",
        category: "rabbits",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvSH4ELRQrls4nubcbFDqjh2w2CRjfkfPCrg&s",
        desc: "Very energetic and loves fresh grass."
    },
    {
        name: "Nemo",
        category: "fishes",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq00uXqOWNZb9Hcc-i0DPZk7MRQRyzxNV-3g&s",
        desc: "A colorful clownfish, shy but beautiful."
    },
    {
        name: "Jasper",
        category: "cats",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBwq9YqYcsEvKF6i5_jvmF9s1g4O1dQjtmUA&s",
        desc: "An orange tabby that enjoys attention."
    },
    {
        name: "Snowball",
        category: "rabbits",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV6sciNNaX8aARMrshYgC1mTPrLiKS5xpGfQ&s",
        desc: "Fluffy and loves carrots."
    },
    {
        name: "Bubbles",
        category: "fishes",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE8uPGT72kOS1gzAB1e-kI5xBNhMag1YeYNA&s",
        desc: "Small tropical fish, needs a warm tank."
    },
    {
        name: "Goldie",
        category: "fishes",
        img: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5",
        desc: "Quiet swimmer, very low maintenance."
    },
    {
        name: "Sky",
        category: "parrots",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQNO_VHlW3VGyiFBU8PMTxD3QzSTg5TDy2oQ&s",
        desc: "Quiet but intelligent blue budgie."
    },
    {
        name: "Leo",
        category: "cats",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-YIGV8GTRHiW_KACLMhhi9fEq2T5BDQcEyA&s",
        desc: "Very playful kitten, loves string."
    }
];


const wrapper = document.querySelector('.wrapper');
const categorySelect = document.querySelector('#category');
const addBtn = document.querySelector('#btn');

function displayPets(pets) {
    wrapper.innerHTML = '';

    if (pets.length === 0) {
        wrapper.innerHTML = '<h3>No pets found in this category.</h3>';
        return;
    }

    pets.forEach(pet => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        card.innerHTML = `
            <img src="${pet.img}" 
                 alt="${pet.name}" 
                 class="pet-image-clickable" 
                 data-pet-name="${pet.name}"> 
            <div class="card-body">
                <h3 class="card-title">${pet.name}</h3>
                <span class="card-category">${pet.category}</span>
                <p>${pet.desc}</p>
            </div>
        `;
        
        wrapper.appendChild(card);
    });
}

displayPets(petsData);

categorySelect.addEventListener('change', (e) => {
    const selectedCategory = e.target.value;

    if (selectedCategory === 'all') {
        displayPets(petsData);
    } else {
        const filteredPets = petsData.filter(pet => pet.category === selectedCategory);
        displayPets(filteredPets);
    }
});

wrapper.addEventListener('click', (e) => {
    if (e.target.classList.contains('pet-image-clickable')) {
        const petName = e.target.dataset.petName;

        const confirmation = confirm(`${petName} ni sotib olishni tasdiqlaysizmi?`);

        if (confirmation) {
            petsData = petsData.filter(pet => pet.name !== petName);

            displayPets(petsData);

            alert(`${petName} muvaffaqiyatli sotib olindi!`);
        }
    }
});

addBtn.addEventListener('click', () => {
    let modal = document.createElement("div");
    
    modal.classList.add("modal"); 
    modal.style.display = "block"; 

    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>Yangi hayvon qo'shish</h2>
            <form id="dynamicForm">
                <input type="text" id="inputName" placeholder="Laqabi (Ismi)" required style="width: 100%; margin-bottom: 10px; padding: 8px;">
                
                <select id="inputCategory" style="width: 100%; margin-bottom: 10px; padding: 8px;">
                    <option value="cats">Cats</option>
                    <option value="dogs">Dogs</option>
                    <option value="rabbits">Rabbits</option>
                    <option value="fishes">Fishes</option>
                    <option value="parrots">Parrots</option>
                </select>

                <input type="text" id="inputImg" placeholder="Rasm URL (ixtiyoriy)" style="width: 100%; margin-bottom: 10px; padding: 8px;">
                <input type="text" id="inputDesc" placeholder="Ta'rif" required style="width: 100%; margin-bottom: 10px; padding: 8px;">

                <button type="submit" style="background: green; color: white; padding: 10px; border: none; cursor: pointer; width: 100%;">Saqlash</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.remove(); 
    });

    const form = modal.querySelector('#dynamicForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newPet = {
            name: document.querySelector('#inputName').value,
            category: document.querySelector('#inputCategory').value,
            img: document.querySelector('#inputImg').value || "https://via.placeholder.com/500x300?text=No+Image",
            desc: document.querySelector('#inputDesc').value
        };

        petsData.push(newPet);
        displayPets(petsData);

        modal.remove();
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.remove();
        }
    }, { once: true });
});