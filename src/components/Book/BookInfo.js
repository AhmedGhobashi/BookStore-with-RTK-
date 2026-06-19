import React, { Fragment } from 'react';

const BookInfo = ({info}) => {
  console.log(info);
  return (
    <Fragment>
      <h2>Book Details</h2>
      {Object.keys(info).length > 0 ? (
        <div>
          <p className="fw-bold">Title: {info.title}</p>
          <p className="fw-light">Description: {info.description}</p>
          <p className="fst-italic">Price: {info.price}</p>
          <h3 className="fst-italic">Author: {info.username}</h3>
        </div>
      ) : (
        <div className="alert alert-secondary" role="alert">
          There is no book selected yet. Please select!
        </div>
      )}
    </Fragment>
  );
};

export default BookInfo;
