document.addEventListener("DOMContentLoaded", function () {

    // HİZMETLER
    const services = [
        {
            id: 1,
            name: "İhracat Danışmanlığı",
            description: "İhracat süreçleri, belge hazırlığı ve uluslararası satış danışmanlığı.",
            price: 4500,
            icon: "🌍",
            category: "ihracat"
        },
        {
            id: 2,
            name: "Uluslararası Pazar Araştırması",
            description: "Hedef ülkelerin, müşteri potansiyelinin ve rekabet koşullarının analizi.",
            price: 7500,
            icon: "📊",
            category: "pazar"
        },
        {
            id: 3,
            name: "Lojistik Planlaması",
            description: "Uluslararası taşımacılık ve tedarik zinciri çözümleri.",
            price: 3500,
            icon: "🚢",
            category: "lojistik"
        },
        {
            id: 4,
            name: "Gümrük Danışmanlığı",
            description: "Gümrük süreçleri ve dış ticaret belgeleri konusunda danışmanlık.",
            price: 4000,
            icon: "📑",
            category: "gumruk"
        },
        {
            id: 5,
            name: "Dış Ticaret Strateji Paketi",
            description: "İşletmelere özel kapsamlı dış ticaret ve büyüme planlaması.",
            price: 9500,
            icon: "🤝",
            category: "dis-ticaret"
        },
        {
            id: 6,
            name: "İhracat Pazara Giriş Danışmanlığı",
            description: "Ürünlerin uluslararası pazarlara sunulması ve ihracat stratejilerinin oluşturulması.",
            price: 6000,
            icon: "🌐",
            category: "ihracat"
        }
    ];

    let cart = JSON.parse(localStorage.getItem("ebrarCart")) || [];
    let favorites = JSON.parse(localStorage.getItem("ebrarFavorites")) || [];

    const container = document.getElementById("serviceContainer");
    const favoriteContainer = document.getElementById("favorite-list");

    function formatPrice(price) {
        return price.toLocaleString("tr-TR") + " TL";
    }

    // HİZMETLERİ GÖSTER
    function renderServices(category = "all") {

        if (!container) return;

        const filteredServices = category === "all"
            ? services
            : services.filter(service => service.category === category);

        container.innerHTML = "";

        if (filteredServices.length === 0) {
            container.innerHTML = "<p>Bu kategoride henüz hizmet bulunmuyor.</p>";
            return;
        }

        filteredServices.forEach(service => {

            const card = document.createElement("div");
            card.className = "service-card";

            card.innerHTML = `
                <div class="service-icon">${service.icon}</div>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <div class="service-price">${formatPrice(service.price)}</div>

                <div class="service-buttons">
                    <button class="add-cart" onclick="addToCart(${service.id})">
                        Sepete Ekle
                    </button>

                    <button class="favorite-btn" onclick="toggleFavorite(${service.id})">
                        ${favorites.includes(service.id) ? "♥" : "♡"}
                    </button>
                </div>
            `;

            container.appendChild(card);
        });
    }

    // KATEGORİ FİLTRELEME
    window.filterServices = function(category) {

        renderServices(category);

        const serviceSection = document.getElementById("hizmetler");

        if (serviceSection) {
            serviceSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };

    // TÜM HİZMETLER
    window.showAllServices = function() {
        renderServices("all");
    };

    // FAVORİLER
    function renderFavorites() {

        if (!favoriteContainer) return;

        const favoriteServices = services.filter(service =>
            favorites.includes(service.id)
        );

        if (favoriteServices.length === 0) {
            favoriteContainer.innerHTML = "<p>Henüz favori hizmet eklemediniz.</p>";
            return;
        }

        favoriteContainer.innerHTML = favoriteServices.map(service => `
            <div class="service-card">
                <div class="service-icon">${service.icon}</div>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <div class="service-price">${formatPrice(service.price)}</div>

                <div class="service-buttons">
                    <button class="add-cart" onclick="addToCart(${service.id})">
                        Sepete Ekle
                    </button>

                    <button class="favorite-btn" onclick="toggleFavorite(${service.id})">
                        ♥
                    </button>
                </div>
            </div>
        `).join("");
    }

    // SEPETE EKLE
    window.addToCart = function(id) {

        const service = services.find(item => item.id === id);

        if (!service) return;

        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...service, quantity: 1 });
        }

        localStorage.setItem("ebrarCart", JSON.stringify(cart));

        alert(service.name + " sepetinize eklendi!");
    };

    // FAVORİ EKLE / ÇIKAR
    window.toggleFavorite = function(id) {

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        localStorage.setItem("ebrarFavorites", JSON.stringify(favorites));

        renderServices();
        renderFavorites();
    };

    // RANDEVU FORMU
    const appointmentForm = document.getElementById("appointment-form");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = appointmentForm.querySelector('input[type="text"]').value.trim();
            const email = appointmentForm.querySelector('input[type="email"]').value.trim();
            const date = appointmentForm.querySelector('input[type="date"]').value;
            const subject = appointmentForm.querySelector("select").value;

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (new Date(date + "T00:00:00") < today) {
                alert("Lütfen bugünden ileri bir tarih seçin.");
                return;
            }

            let appointments = JSON.parse(localStorage.getItem("ebrarAppointments")) || [];

            appointments.push({ name, email, date, subject });

            localStorage.setItem("ebrarAppointments", JSON.stringify(appointments));

            alert("Randevu talebiniz başarıyla kaydedildi!");

            appointmentForm.reset();
        });
    }

    // TEKLİF FORMU
    const quoteForm = document.getElementById("quote-form");

    if (quoteForm) {

        quoteForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const inputs = quoteForm.querySelectorAll("input, select, textarea");

            const quote = {
                name: inputs[0].value.trim(),
                email: inputs[1].value.trim(),
                service: inputs[2].value,
                message: inputs[3].value.trim()
            };

            let quotes = JSON.parse(localStorage.getItem("ebrarQuotes")) || [];

            quotes.push(quote);

            localStorage.setItem("ebrarQuotes", JSON.stringify(quotes));

            alert("Teklif talebiniz başarıyla kaydedildi!");

            quoteForm.reset();
        });
    }

    // İLETİŞİM FORMU
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            const mailBody =
                "Ad Soyad: " + name + "\n" +
                "E-posta: " + email + "\n\n" +
                "Mesaj: " + message;

            window.location.href =
                "mailto:info@ebrarglobal.com?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(mailBody);
        });
    }

    // MÜŞTERİ YORUMLARI
    const reviewForm = document.getElementById("review-form");
    const reviewList = document.getElementById("review-list");

    let reviews = JSON.parse(localStorage.getItem("ebrarReviews")) || [];

    function renderReviews() {

        if (!reviewList) return;

        reviewList.innerHTML = "";

        if (reviews.length === 0) {
            reviewList.textContent = "Henüz müşteri yorumu bulunmuyor.";
            return;
        }

        reviews.forEach(review => {

            const card = document.createElement("div");
            card.className = "review-card";

            const name = document.createElement("h4");
            name.textContent = review.name;

            const stars = document.createElement("div");
            stars.className = "review-stars";
            stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

            const message = document.createElement("p");
            message.textContent = review.message;

            const date = document.createElement("span");
            date.className = "review-date";
            date.textContent = review.date;

            card.append(name, stars, message, date);

            reviewList.appendChild(card);
        });
    }

    if (reviewForm) {

        reviewForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("review-name").value.trim();
            const rating = Number(document.getElementById("review-rating").value);
            const message = document.getElementById("review-message").value.trim();

            if (!name || !message || rating < 1 || rating > 5) {
                alert("Lütfen tüm alanları doğru şekilde doldurun.");
                return;
            }

            reviews.unshift({
                name,
                rating,
                message,
                date: new Date().toLocaleDateString("tr-TR")
            });

            localStorage.setItem("ebrarReviews", JSON.stringify(reviews));

            renderReviews();
            reviewForm.reset();

            alert("Yorumunuz başarıyla eklendi!");
        });
    }

    // SAYFA AÇILDIĞINDA
    renderServices();
    renderFavorites();
    renderReviews();

});

// YUKARI ÇIK BUTONU
document.addEventListener("DOMContentLoaded", function() {

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.style.display = "none";

        window.addEventListener("scroll", function() {
            backToTop.style.display = window.scrollY > 300 ? "block" : "none";
        });

        backToTop.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});