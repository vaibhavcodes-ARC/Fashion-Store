# STYLESPHERE 

StyleSphere is a premium luxury fashion e-commerce platform built with Django. It features a meticulously crafted, responsive editorial design with seamless light/dark mode toggling, robust user authentication, dynamic product filtering, and a complete order management system.

## 🌟 Key Features

- **Premium UI/UX**: Designed with a luxury editorial aesthetic, utilizing Tailwind CSS for a modern, responsive layout.
- **Dynamic Theming**: Seamless Light and Dark mode toggling with a `localStorage` persistence layer.
- **User Authentication**: Secure Login, Signup, and Logout functionality using Django's built-in authentication system.
- **Premium Profile Dashboard**: 
  - Dual-state handling (Guest Splash Page vs. Authenticated Dashboard).
  - Manage personal information, upload profile pictures, and view real-time order history.
- **E-Commerce Functionality**:
  - Browse categorized collections (Men, Women, Accessories, Footwear, Beauty, Lifestyle) with custom editorial heroes.
  - Cart and Wishlist management.
  - Complete checkout flow with dynamic total calculation and invoice generation.
- **Robust Architecture**: Centralized Django template inheritance (`base.html`) ensuring a consistent UI across all routes.

## 🛠️ Technology Stack

- **Backend**: Python, Django
- **Database**: SQLite3 (Default for local development)
- **Frontend**: HTML5, Vanilla JavaScript, Tailwind CSS (via CDN)
- **Icons & Fonts**: Google Material Symbols, Playfair Display, Plus Jakarta Sans

---

## 🚀 How to Run Locally

Follow these steps to set up and run StyleSphere on any PC or Mac.

### Prerequisites
Make sure you have the following installed on your machine:
- [Python 3.x](https://www.python.org/downloads/) (Preferably 3.10+)
- [Git](https://git-scm.com/)

### Step-by-Step Setup

**1. Clone the repository**
(If you haven't already downloaded the project folder):
```bash
git clone https://github.com/YourUsername/StyleSphere.git
cd StyleSphere
```

**2. Create a Virtual Environment**
It's highly recommended to use a virtual environment to isolate the project dependencies.
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

**3. Install Dependencies**
Install Django and any other required Python packages (like Pillow for image handling).
```bash
pip install -r requirements.txt
```
*(Note: If `requirements.txt` is missing, manually install dependencies by running: `pip install django pillow`)*

**4. Apply Database Migrations**
Set up the SQLite database and run all necessary migrations.
```bash
python manage.py makemigrations
python manage.py migrate
```

**5. Create a Superuser (Admin)**
To access the Django Admin panel and manage products/categories, create an admin account:
```bash
python manage.py createsuperuser
```
Follow the prompts to enter a username, email, and password.

**6. Run the Development Server**
Start the local server!
```bash
python manage.py runserver
```

**7. View the Application**
Open your web browser and navigate to:
- **Main Website**: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- **Admin Dashboard**: [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

---

## 📁 Project Structure

```text
stylesphere-main/
│
├── config/                  # Main Django project settings (settings.py, urls.py)
├── core/                    # Core app for standard views (Home, About, Journal)
├── products/                # App handling Product models, search, and category views
├── users/                   # App managing Authentication and User Profiles
├── cart/                    # App managing Cart sessions and Checkout logic
├── orders/                  # App managing Order creation and History
│
├── media/                   # Uploaded media files (Product images, Profile pictures)
├── base.html                # Master layout template (Navbar, Footer, CSS)
├── index.html               # Homepage template
├── ...                      # Other HTML templates
└── manage.py                # Django management script
```

## 🤝 Contributing
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
