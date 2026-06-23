# Swiggy Clone 🍔

A food ordering web application inspired by Swiggy, built using **React**, **Redux Toolkit**, **React Router**, and modern frontend development practices.

## 🚀 Features

- Browse restaurants
- View restaurant details and menu items
- Search restaurants
- Add items to cart
- Remove items from cart
- Clear cart
- Redux state management
- Responsive UI
- Dynamic routing
- Context API for user information
- Persistent cart (if Redux Persist is used)

## 🛠️ Tech Stack

- React
- Redux Toolkit
- React Redux
- React Router DOM
- JavaScript (ES6+)
- CSS3
- Vite
- Axios / Fetch API

## 📁 Project Structure

```bash
src/
│
├── components/
│   ├── Header.jsx
│   ├── Body.jsx
│   ├── RestaurantCard.jsx
│   ├── RestaurantDetails.jsx
│   ├── Cart.jsx
│   ├── Search.jsx
│
├── utils/
│   ├── appStore.js
│   ├── cartSlice.js
│   ├── userContext.js
│
├── App.jsx
├── main.jsx
```

## ⚙️ Installation

```bash
git clone <your-repository-url>
cd swiggy-clone
npm install
npm run dev
```

## Redux Implementation

### Store Configuration

```js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default appStore;
```

### Cart Slice

```js
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      state.items.length = 0;
    },
  },
});
```

## Learning Outcomes

- React Hooks
- Redux Toolkit
- React Router
- API Integration
- State Management
- Context API
- Responsive UI Design

## Future Enhancements

- User Authentication
- Payment Gateway Integration
- Order History
- Wishlist
- Dark Mode
- Real-time Order Tracking

## Author

**Deepak Goyal**
