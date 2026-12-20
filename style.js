/* General Styling */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #202421;
    color: #ffffff;
    line-height: 1.6;
}

/* Navigation */
header {
    background: #303630;
    position: sticky;
    top: 0;
    z-index: 100;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 8%;
}

.logo {
    font-size: 25px;
    color: #ffffff;
}

.logo span {
    color: #a3b18a;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 30px;
}

.nav-links a {
    text-decoration: none;
    color: #d1d5db;
    transition: 0.3s;
}

.nav-links a:hover {
    color: #a3b18a;
}

/* Home Section */
.home {
    min-height: 85vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 60px 20px;
    background:
        radial-gradient(circle at center, #414d39, #202421 70%);
}

.home-content {
    max-width: 800px;
}

.tagline {
    color: #b5c496;
    letter-spacing: 3px;
    font-size: 13px;
    margin-bottom: 20px;
}

.home h1 {
    font-size: 48px;
    margin-bottom: 15px;
}

.home h1 span {
    color: #a3b18a;
}

.home h3 {
    color: #c5d1b0;
    margin-bottom: 20px;
}

.home p {
    color: #d1d5db;
    margin-bottom: 30px;
}

.btn {
    display: inline-block;
    background: #657a45;
    color: white;
    padding: 12px 30px;
    text-decoration: none;
    border-radius: 8px;
    transition: 0.3s;
}

.btn:hover {
    background: #a3b18a;
    color: #202421;
}

/* Common Sections */
.section {
    padding: 80px 8%;
    text-align: center;
}

.section h2 {
    font-size: 32px;
    color: #a3b18a;
    margin-bottom: 10px;
}

.subtitle {
    color: #aeb5ad;
    margin-bottom: 35px;
}

/* Cipher Boxes */
.cipher-box {
    max-width: 650px;
    margin: auto;
    background: #343b35;
    padding: 35px;
    border-radius: 15px;
    border: 1px solid #56624f;
    text-align: left;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.cipher-box label {
    display: block;
    margin: 18px 0 8px;
    color: #e5e9e1;
}

.cipher-box input,
.cipher-box textarea {
    width: 100%;
    padding: 14px;
    border: 1px solid #626e5b;
    border-radius: 7px;
    background: #202421;
    color: white;
    font-size: 15px;
    outline: none;
    font-family: inherit;
}

.cipher-box textarea {
    min-height: 110px;
    resize: vertical;
}

.cipher-box input:focus,
.cipher-box textarea:focus {
    border-color: #a3b18a;
}

.cipher-box button {
    width: 100%;
    padding: 14px;
    margin-top: 22px;
    background: #657a45;
    color: white;
    border: none;
    border-radius: 7px;
    font-size: 16px;
    cursor: pointer;
    transition: 0.3s;
}

.cipher-box button:hover {
    background: #a3b18a;
    color: #202421;
}

/* Information */
.info-content {
    max-width: 850px;
    margin: 35px auto 0;
    text-align: left;
    background: #343b35;
    padding: 35px;
    border-radius: 15px;
    border: 1px solid #56624f;
}

.info-content h3 {
    color: #a3b18a;
    margin: 25px 0 10px;
}

.info-content p,
.info-content li {
    color: #d1d5db;
}

.info-content ul {
    padding-left: 25px;
}

.formula {
    background: #202421;
    color: #c5d1b0;
    padding: 15px;
    border-radius: 7px;
    margin: 12px 0;
    font-size: 19px;
    text-align: center;
}

/* Footer */
footer {
    background: #303630;
    padding: 30px;
    text-align: center;
    color: #aeb5ad;
}

footer h3 {
    color: #a3b18a;
    margin-bottom: 10px;
}

/* Responsive Design */
@media (max-width: 768px) {

    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
    }

    .home h1 {
        font-size: 34px;
    }

    .section {
        padding: 55px 5%;
    }

    .cipher-box,
    .info-content {
        padding: 20px;
    }
}
/* Updated Home Design */

.home {
    min-height: 85vh;
    text-align: left;
    padding: 80px 8%;
}

.home-content {
    max-width: 1200px;
    width: 100%;
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    align-items: center;
    gap: 60px;
}

.hero-text h1 {
    font-size: 48px;
    line-height: 1.2;
    margin-bottom: 20px;
}

.hero-text h1 span {
    display: block;
    color: #a3b18a;
}

.hero-text h3 {
    color: #c5d1b0;
    margin-bottom: 20px;
}

.hero-text p {
    color: #d1d5db;
}

.tagline {
    display: inline-flex;
    align-items: center;
    gap: 10px;
}

.status-dot {
    width: 9px;
    height: 9px;
    background: #a3b18a;
    border-radius: 50%;
}

.hero-buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
}

.btn-outline {
    background: transparent;
    border: 1px solid #a3b18a;
    color: #a3b18a;
}

.btn-outline:hover {
    background: #a3b18a;
    color: #202421;
}


/* Hero Preview Card */

.hero-card {
    background: #343b35;
    padding: 30px;
    border-radius: 15px;
    border: 1px solid #56624f;
    box-shadow: 0 15px 40px rgba(0,0,0,0.25);
}

.card-top {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    letter-spacing: 2px;
    color: #a3b18a;
    margin-bottom: 25px;
}

.card-dot {
    width: 10px;
    height: 10px;
    background: #a3b18a;
    border-radius: 50%;
}

.hero-card h3 {
    color: #ffffff;
    margin-bottom: 25px;
}

.cipher-preview {
    display: grid;
    gap: 12px;
}

.preview-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 15px;
    background: #252c27;
    border: 1px solid #485448;
    border-radius: 8px;
}

.preview-item small {
    color: #aeb5ad;
    font-size: 11px;
    letter-spacing: 1px;
}

.preview-item strong {
    color: #e5e9e1;
    letter-spacing: 3px;
}

.preview-item.result {
    background: #46563b;
    border-color: #a3b18a;
}

.preview-item.result strong {
    color: #d5e6b8;
}

.card-note {
    margin-top: 20px;
    margin-bottom: 0 !important;
    font-size: 12px;
    color: #aeb5ad;
}


/* Features Section */

.features {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    padding: 40px 8% 80px;
    background: #202421;
}

.feature-card {
    background: #343b35;
    border: 1px solid #56624f;
    border-radius: 12px;
    padding: 30px;
    transition: 0.3s;
}

.feature-card:hover {
    transform: translateY(-5px);
    border-color: #a3b18a;
}

.feature-number {
    display: block;
    font-size: 28px;
    font-weight: bold;
    color: #a3b18a;
    margin-bottom: 15px;
}

.feature-card h3 {
    color: #ffffff;
    margin-bottom: 12px;
}

.feature-card p {
    color: #d1d5db;
    margin-bottom: 20px;
    font-size: 14px;
}

.feature-card a {
    color: #a3b18a;
    text-decoration: none;
    font-weight: bold;
}


/* Responsive */

@media (max-width: 900px) {

    .home-content {
        grid-template-columns: 1fr;
        gap: 35px;
    }

    .features {
        grid-template-columns: 1fr;
    }

}

@media (max-width: 768px) {

    .home {
        padding: 60px 5%;
    }

    .hero-text h1 {
        font-size: 34px;
    }

    .hero-card {
        padding: 20px;
    }

    .hero-buttons {
        flex-direction: column;
    }

    .hero-buttons .btn {
        text-align: center;
    }

}
