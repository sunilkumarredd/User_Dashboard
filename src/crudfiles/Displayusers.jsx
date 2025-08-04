import React from 'react';

const Displayusers = (props) => {
  const { firstname, lastname, age, city } = props;

  return (
    <div className="user-card">
      <h1>{firstname} {lastname}</h1>
      <h3>City: {city}</h3>
      <h3>Age: {age}</h3>
    </div>
  );
};

export default Displayusers;