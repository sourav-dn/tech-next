# TechNext - Tech Gadget Application

## 📚 Project Description

TechNext is a tech gadget website where user can buy any gadgets and also explore many things.

## 🚀 Live Website

🔗 [Visit TechNext](https://tech-next-chi.vercel.app/)

---

**Key Features:**
- Browse gadget collections
- User authentication with google
- Detailed product information pages
- Add new products to the collection
- Responsive design with Tailwind CSS
- MongoDB database integration

## 🚀 Setup & Installation Instructions

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd Tech-Next
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Database Setup**
   - Set up a MongoDB database (either locally or using MongoDB Atlas)
   - Update the `MONGODB_URI` in your environment variables
   - The application will automatically create the necessary collections

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production
```bash
npm run build
npm start
```

## 📁 Route Summary

### Public Routes
- **`/`** - Home page with hero section and featured products
- **`/products`** - Browse all products in the collection
- **`/products/[id]`** - Individual products details page
- **`/login`** - User Google login page


### Protected Routes
- **`/add-product`** - Add new products to the collection (requires authentication)
- **`/profile`** - User profile page (requires authentication)

### API Routes
- **`/api/auth/[...nextauth]`** - NextAuth.js authentication endpoints
- **`/api/products`** - POST endpoint for adding new products


## 🛠️ Technologies Used

- **Frontend**: Next.js 15, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS with custom components