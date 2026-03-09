# API Formations

## Installation

```bash
npm install
npm run dev
```

Serveur : **http://localhost:3000**

## Routes Publiques

**GET** `/api/v1/health`

**GET** `/api/v1/courses`  
Filtres : q, category, level, published, limit

**GET** `/api/v1/courses/stats`

## Routes Protégées

Header requis : `x-user-role`

**GET** `/api/v1/me`  
Rôle : ANY

**POST** `/api/v1/courses`  
Rôle : INSTRUCTOR, ADMIN

**DELETE** `/api/v1/courses/:id`  
Rôle : ADMIN
