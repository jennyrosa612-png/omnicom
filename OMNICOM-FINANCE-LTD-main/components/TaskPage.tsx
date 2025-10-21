"use client"
import { useState } from 'react';
import { motion } from 'framer-motion';

const TaskContent = () => {
  const [activeTab, setActiveTab] = useState<'inProgress' | 'completed'>('inProgress');

  const handleTabClick = (tab: 'inProgress' | 'completed') => {
    setActiveTab(tab);
  };

  return (
    <div className=" mt-4">
      <div className="flex justify-between items-start mb-4 mx-6">
        <div className="w-1/2">
          <h2 className="text-md font-semibold ">Active Task</h2>
          <div className="text-white font-serif text-bold text-3xl">0</div>
        </div>
        <div className="w-1/2">
          <h2 className="text-md font-semibold ">Completed Tasks</h2>
          <div className="text-white font-serif text-bold text-3xl">0</div>
        </div>
      </div>

      <div className="bg-slate-200 rounded-t-2xl min-h-screen  shadow-md">
        <div className="mx-5 mt-6 pt-6">
        <div className="flex justify-between   bg-white m-2 rounded-xl py-2 px-5">
          <button
            className={`  m-2 px-4 ${activeTab === 'inProgress' ? 'text-yellow-400' : 'text-black'}`}
            onClick={() => handleTabClick('inProgress')}
          >
            In Progress
            <span className={`h-2 w-2 rounded-full ${activeTab === 'inProgress' ? 'bg-yellow-500 w-10 h-1' : ''} group-hover:bg-yellow-500 transition-all duration-150 delay-100`}></span>
          </button>

          <button
            className={` m-2 px-4 ${activeTab === 'completed' ?  'text-yellow-400' : 'text-black'}`}
            onClick={() => handleTabClick('completed')}
          >
            Completed
            <span className={`h-2 w-2 rounded-full ${activeTab === 'completed' ? 'bg-yellow-500 w-10 h-1' : ''} group-hover:bg-yellow-500 transition-all duration-150 delay-100`}></span>
          </button>
        </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-black m-4 mt-8"
        >
          {activeTab === 'inProgress' ? (
            <div>No task in progress</div>
          ) : (
            <div> No completed task</div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TaskContent;
