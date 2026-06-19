import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { logInsert } from "./reportSlice";


/*
creating asyncThunk action to get Data from JSON server
"book/getBooks" book > slice name, getBooks > the type of asyncThunk action
and we did export here not down in the (export const {} = bookSlice.actions)
why? simply because it's in the extra not in the reducers
*/
export const getBooks = createAsyncThunk("book/getBooks", async(_, thunkAPI)=>{
  // to be able to handle error, you should do this
  // get rejectWithValue from thunkAPI 
  // and pass error.mesagme to it in the catch part 
  const { rejectWithValue } = thunkAPI;

  try {
    const res = await fetch("http://localhost:3009/books");
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    return rejectWithValue(error.message);
  }
})

export const insertBook = createAsyncThunk(
  "book/insertBook",
  async (bookData, thunkAPI) => {
    const { rejectWithValue, getState, dispatch } = thunkAPI;

    try {
        bookData.username = getState().auth.name;
      const res = await fetch("http://localhost:3009/books", {
        method: "POST",
        body: JSON.stringify(bookData),
        headers: {
            "content-type": "application/json; charset=UTF-8"
        }
      });
      const data = await res.json();
      console.log(data);
      dispatch (logInsert({name:"inserting book", process: "success", bookName: bookData.title})) // dispatch action in action :D
      return data;
    } catch (error) {
        dispatch(
          logInsert({
            name: "inserting book", process: "failed",
          }),
        );
      return rejectWithValue(error.message);
    }
  },
);

export const deleteBook = createAsyncThunk(
  "book/deleteBook",
  async (item, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const res = await fetch(`http://localhost:3009/books/${item.id}`, {
        method: "DELETE",
        headers: {
          "content-type": "application/json; charset=UTF-8",
        },
      });
      console.log("id of deleted book is: ", item.id);
      return item;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);





const bookSlice = createSlice({
  name: "book",
  initialState: { books: [], isLoading: false, error: null, },
  reducers: {},
  /* 
    adding the asynThunk getBooks to extra reducers
    it returns 3 types of actions 
    */
  extraReducers: {
    // getting books
    [getBooks.pending]: (state, action) => {
      state.isLoading = true;
      state.error = null;
      console.log(action);
    },
    [getBooks.fulfilled]: (state, action) => {
      state.isLoading = false;
      state.books = action.payload;
      console.log(action);
    },
    [getBooks.rejected]: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      console.log(action);
    },

    //inserting a new book
    [insertBook.pending]: (state, action) => {
      state.isLoading = true;
      state.error = null;
      console.log(action);
    },
    [insertBook.fulfilled]: (state, action) => {
      state.isLoading = false;
      state.books.push(action.payload);
      console.log(action);
    },
    [insertBook.rejected]: (state, action) => {
      state.isLoading = false;
      console.log(action);
    },

    // deleting a book
    [deleteBook.pending]: (state, action) => {
      state.isLoading = true;
      state.error = null;
      console.log(action);
    },
    [deleteBook.fulfilled]: (state, action) => {
      state.isLoading = false;
      state.books = state.books.filter ((el)=> el.id !== action.payload.id);
      console.log(action);
    },
    [deleteBook.rejected]: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      console.log(action.payload);
    },
  },
});

export default bookSlice.reducer;



/*
NOTE: i will call the dispatch in books container instead of callinf it twice in the children
and i can spread it around them later :D

*/