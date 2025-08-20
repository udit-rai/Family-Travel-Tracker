# 🌍 Travel Tracker – Multi-User World Map Journal  

## 📝 Description  
The **Travel Tracker** is a full-stack web application that lets families and friends keep a shared record of the countries they’ve visited.  Each user (or family member) has their own profile with a personalized world map that highlights the countries they’ve explored. Database has been optimized with constraints.

Built with **Node.js, Express, EJS, and PostgreSQL**, the app blends clean UI with robust data handling. Recruiters and users alike can immediately see the impact: data-driven personalization brought to life in a beautiful, interactive visualization.  

---
## 📸 Screenshots  
```md
![Home Page](screenshots/home.png)
![User Map](screenshots/user_1.png)
![User Map](screenshots/user_2.png)
![New User](screenshots/new_user.png)

---

## 🚀 Features  
- **Multi-User Support** → Add multiple family members or friends, each with their own profile.  
- **Interactive Map Visualization** → Countries light up in a unique color when visited, making the world map a living travel journal.  
- **Add & Track Countries** → Easily add new countries to a person’s visited list with instant updates to their map.  
- **Database-Backed Persistence** → All data stored securely in **PostgreSQL**.  
- **Clean, Responsive UI** → Built with **EJS templates** for a polished, dynamic user experience.  

---

## 🛠️ Tech Stack  
- **Frontend:** EJS, CSS, JavaScript  
- **Backend:** Node.js, Express  
- **Database:** PostgreSQL  
- **Data Visualization:** World map rendering with dynamic country highlighting  
---

## 📂 Project Setup (Local Development)
1. ### Clone Git Repo
```bash 
git clone https://github.com/udit-rai/travel-tracker.git
cd travel-tracker
```
2. ### Install dependencies
```bash
npm install
```
3. ### Set up PostgreSQL database:
```sql
CREATE DATABASE travel_tracker;
```
```sql
CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(30),
    color VARCHAR(30)
);
```
```sql
CREATE TABLE visited_countries (
    id INTEGER REFERENCES users(id),
    country_code VARCHAR(2)
)
```
Using pgAdmin, import the .csv file given into a `countries` table within the DB. Ensure to keep the same column headers. 
4. ### Start server
`node index.js`

5. ### Visit Site
http://localhost:3000