import Task from '../components/Task';

interface TaskData {
  imageSrc: string;
  taskName: string;
  amount: number;
  status: 'Unlock' | 'Locked';
}

const tasks: TaskData[] = [
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/ref.jpg', taskName: 'Referral', amount: 100, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/tea.jpg', taskName: 'Supa Team', amount: 200, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0089.jpg', taskName: 'Treasure', amount: 80, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0095.jpg', taskName: 'Coal', amount: 120, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0090.jpg', taskName: 'Platinum', amount: 500, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0087.jpg', taskName: 'Bronze', amount: 75, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0091.jpg', taskName: 'Silver', amount: 60, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0088.jpg', taskName: 'Diamond', amount: 90, status: 'Locked' },
  { imageSrc: 'https://fabxjbeqsvmjfzxapfsa.supabase.co/storage/v1/object/public/assets/IMG-20240531-WA0096.jpg', taskName: 'Gold', amount: 110, status: 'Locked' }
];

const TaskComponent: React.FC = () => {
  return (
    <div className="bg-white mx-12 rounded-xl shadow-md p-4">
      <h1 className="text-2xl font-bold mb-6 text-black mx-2">Tasks</h1>
      {tasks.map((task, index) => (
        <Task
          key={index}
          imageSrc={task.imageSrc}
          taskName={task.taskName}
          amount={task.amount}
          status={task.status}
        />
      ))}
    </div>
  );
};

export default TaskComponent;
