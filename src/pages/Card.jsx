import React from 'react';
import Button from './Button';

const Card = ({ cardTitle, cardBody }) => {

  const handleClick = () => {
    alert(`Button in "${cardTitle}" clicked`);
  };

  return (
    <div className="card h-100 shadow-sm ">
      <div className="card-body d-flex flex-column ">
        <h5 className="card-title">{cardTitle}</h5>
        <p className="card-text flex-grow-1">{cardBody}</p>


        <Button
          title="View More"
          color="btn btn-primary mt-auto w-100"
          padding="py-2"
          test={handleClick}
        />
      </div>
    </div>
  );
};

export default Card;
