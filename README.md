# Role-Based Access Control (RBAC) — MERN Stack


## Backend Setup

### Database
Use **MongoDB Compass** or **MongoDB Atlas**.  
Database name: `role_auth_demo`



### Steps

1. Clone the repository:
   git clone https://github.com/DarkLight-DL/RBAC-App.git



add "type": "module", in pakage.json 


--------------------------------------------------------------------------------------------------------------------

# pakage

# Frontend 

 0. npx create-react-app my-app
 1. Material UI
 2. Axios 
 3. npm install react-router-dom


# Backend

 0. npm init -y (package.json)
 1. Node.js
 2. Express.js 
 3. cors
 4. bcryptjs
 5. dotenv
 6. jsonwebtoken
 7. mongoose
 8. nodemon (dev)

# use

1. MongoDB for  Mongoose 
2. Authentication | JWT (jsonwebtoken)
3. bcryptjs 
4. State Management | React Context API 
5. Styling | Material UI (MUI) 

------------------------------------------------------
# Postman 
ragister
Endpoints:
POST http://localhost:5000/api/auth/register
# Request Body:
{
  "name": "John",
  "email": "john@example.com",
  "password": "yourpassword",
  "role": "User"
}
# Response:
{
  "token": "JWT_TOKEN_HERE",
}
  "user": {
    "name": "John",
    "email": "John@gmail.com",
    "role": "User",
    "_id": "************",
    "createdAt": "***************",
    "updatedAt": ""***************",",
    "__v": *
}
# Login

POST: http://localhost:5000/api/auth/login

Body

{
  "email": "john@example.com",
  "password": "yourpassword"
}
# Response:
{
  "token": "JWT_TOKEN_HERE",
  "user": {
    "_id": "...",
    "name": "...",
    "email": "...",
    "role": "..."
  }
}
# DELETE
DELETE: http://localhost:5000/api/users/<user_id>

------------------------------------------------------

.env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/rbac
or compess
MONGO_URI=mongodb://localhost:*****/role_auth_demo

JWT_SECRET=your_jwt_secret


