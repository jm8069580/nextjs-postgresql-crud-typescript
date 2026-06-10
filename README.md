# Next.js 16 PostgreSQL CRUD with TypeScript

A modern, fully-typed CRUD application built with Next.js 16, PostgreSQL, TypeScript, and Zod validation.

## 🚀 Tech Stack

- **Next.js 16.2.2** - React framework with App Router
- **TypeScript 5** - Type safety
- **PostgreSQL** - Database
- **Zod** - Schema validation
- **Tailwind CSS 4** - Styling
- **pg** - PostgreSQL client

## 📁 Project Structure

```
src/
├── db/
│   └── client.ts          # PostgreSQL connection pool
├── lib/
│   ├── types.ts           # TypeScript types
│   └── validation.ts      # Zod schemas
├── services/
│   └── itemService.ts     # Business logic
└── components/
    └── .gitkeep           # Reusable React components

app/
├── api/
│   └── items/
│       ├── route.ts       # GET all, POST create
│       └── [id]/route.ts  # GET, PUT, DELETE
├── items/
│   ├── page.tsx           # List view
│   ├── create/page.tsx    # Create form
│   └── [id]/page.tsx      # Detail view
├── layout.tsx             # Root layout
├── page.tsx               # Home page
└── globals.css            # Global styles
```

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update with your PostgreSQL connection string:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/database_name
NODE_ENV=development
```

### 3. Create Database Schema

Run this SQL to set up the items table:

```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 API Endpoints

### Get All Items
```http
GET /api/items
```

### Create Item
```http
POST /api/items
Content-Type: application/json

{
  "name": "Item name",
  "description": "Optional description"
}
```

### Get Item by ID
```http
GET /api/items/:id
```

### Update Item
```http
PUT /api/items/:id
Content-Type: application/json

{
  "name": "Updated name",
  "description": "Updated description"
}
```

### Delete Item
```http
DELETE /api/items/:id
```

## 🎯 Features

✅ Full CRUD operations  
✅ Type-safe database operations  
✅ Request validation with Zod  
✅ Error handling  
✅ Modern React with Server/Client Components  
✅ Tailwind CSS styling  
✅ PostgreSQL integration  

## 📝 Development

### Linting
```bash
npm run lint
```

### Build
```bash
npm run build
```

### Production
```bash
npm run start
```

## 🛠️ Customization

Edit `src/lib/types.ts` to add more fields to the Item model.
Update `src/lib/validation.ts` to add validation rules.
Modify `src/services/itemService.ts` to change business logic.

## 📄 License

MIT
