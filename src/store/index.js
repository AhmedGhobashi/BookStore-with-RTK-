import { configureStore } from "@reduxjs/toolkit";
import books from './booksSlice';
import auth from './authSlice'


export default configureStore({
    reducer:{
        books,auth,
    }
})
