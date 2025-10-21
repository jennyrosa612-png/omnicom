import { Building2, PiggyBank } from 'lucide-react';
import React from 'react';

const TaskWithdraw: React.FC = () => {
  return (
    <div className="p-2 px-4 mx-8  shadow-lg rounded-lg hidden md:flex md:flex-row flex-col justify-start md:justify-between items-center space-x-6">
      <div className="flex items-center space-x-2  mb-2 md:mb-0">
      <PiggyBank className="h-6 w-6 text-gray-400" />
        <span className="font-medium text-gray-400">Weekly Withdraw</span>
      </div>
      <div className="flex items-center space-x-2 mb-2 md:mb-0">
      <Building2 className="h-6 w-6 text-gray-400" />
        <span className="font-medium text-gray-400">Investment Plans</span>
      </div>
    </div>
  );
};

export default TaskWithdraw;
