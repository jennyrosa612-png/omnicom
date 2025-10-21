import React from 'react';
import ModalVideo from './VideoModal';

const LevelUp: React.FC = () => {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg mx-10">
      <h2 className="text-2xl font-bold mb-4 text-black">Task Introduction</h2>
<div className="div">
  <ModalVideo />
</div>
    </div>
  );
};

export default LevelUp;
