import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BookInfo from './BookInfo';
import BooksList from './BooksList';
import { getBooks, deleteBook } from '../../store/booksSlice';
import './book.css';

const PostContainer = () => {
  const {isLoading, books} = useSelector((state)=>state.books);
  console.log(books);
  const {isLoggedIn} = useSelector(state=> state.auth);
  const dispatch = useDispatch();
  const [selectedBook, setSelectedBook]= useState({});

  useEffect(()=>{
    dispatch(getBooks());
  }, [dispatch]);


  const getBookId = (id)=>{
      console.log ("read bookd with id: ", id);
      const selectedBook = books.find((item)=>item.id === id);
      setSelectedBook ((prev)=>{
        return{...prev, ...selectedBook}});
  }




  return (
    <Fragment>
      <hr className='my-5' />
      <div className='row'>
        <div className='col'>
          <BooksList isLoading={isLoading} books = {books} isLoggedIn = {isLoggedIn} deleteBook={deleteBook} dispatch={dispatch} getBookId = {getBookId} />
        </div>
        <div className='col side-line'>
          <BookInfo info ={selectedBook} />
        </div>
      </div>
    </Fragment>
  );
};

export default PostContainer;
