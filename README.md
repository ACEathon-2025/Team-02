# # 🚗 Campus Carpool App: Revolutionizing Student Commutes  

### Transforming how students travel to campus through intelligent ride-sharing technology designed for the academic community.  

---

## 🌍 Overview  

The **Campus Carpool App** connects students for shared rides, reducing commuting costs, easing parking challenges, and promoting sustainable campus transportation.  
Built with AI-powered ride matching and a seamless user experience, it’s an eco-friendly mobility solution designed for universities and colleges.  

---

## 👥 Team EcoRiders  

| Name | Role | Description |
|------|------|--------------|
| **Aditya Kumar Jha (NNM24CS018)** | Full-Stack Developer & AI Enthusiast | Specializes in ML algorithms and backend architecture for intelligent ride matching. |
| **Tarulata Priya (NNM25BT901)** | UI/UX Designer & Sustainability Advocate | Focused on user-centered design and environmental awareness. |

---

## 🎯 Problem Statement  

- **💸 Financial Burden:** Students spend over ₹5,000 monthly on petrol and parking fees.  
- **🚗 Parking Crisis:** Campuses face 40% shortage of parking spaces.  
- **🌫️ Environmental Impact:** 60% excess emissions from single-occupancy vehicles.  

---

## 💡 Our Vision  

To create a **seamless, eco-friendly campus community** where every journey is shared, optimized, and sustainable.  

---

## ⚙️ Key Features  

### 🧠 AI-Powered Matching  
Machine learning matches students using 15+ factors such as route similarity, schedule alignment, and ratings.  

### 🗺️ Dynamic Route Optimization  
Real-time traffic data for best routes and pickup points.  

### 🌱 Carbon Impact Dashboard  
Tracks emission savings, eco-points, and community contribution.  

### 🔒 Safety-First Design  
Verified student profiles, emergency contacts, and live tracking for secure rides.  

---

## 🧩 How It Works  

1. **Register:** Sign up using your college email (Google OAuth).  
2. **Set Preferences:** Input schedule, route, and ride choices.  
3. **Find Matches:** AI suggests best carpool partners.  
4. **Connect:** Chat, plan pickup points, and schedule rides.  
5. **Track Impact:** View savings and carbon footprint reduction.  

---

## 🏗️ Tech Stack  

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Frontend** | React.js | Responsive, intuitive UI for all devices |
| **Backend** | Node.js (Express) | Scalable API and ride-matching logic |
| **Database** | MongoDB | Stores profiles, rides, and real-time data |
| **Maps & APIs** | Leaflet, INRIX Traffic API, Google OAuth | Mapping, traffic data, authentication |

---

## 🧰 Installation & Setup  

To run locally:

```bash
# Clone the repository
git clone https://github.com/yourusername/campus-carpool-app.git

# Navigate into the folder
cd campus-carpool-app

# Install dependencies
npm install

# Create a .env file and add:
# MONGODB_URI=your_mongodb_url
# GOOGLE_CLIENT_ID=your_google_oauth_client_id
# GOOGLE_CLIENT_SECRET=your_google_oauth_secret
# TRAFFIC_API_KEY=your_inrix_or_maps_api_key

# Run the app
npm start
