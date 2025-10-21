import Activity from '../components/Activity';

const activities = [

  {
    imageSrc: '/images/omnicom.png',
    activity: 'Sign Up',
    note: 'Create a new account',
    link: '/sign-up'
  },
  {
    imageSrc: '/images/omnicom.png',
    activity: 'Set Payment',
    note: 'Choose your payment method via crypto',
    link: '/account'
  },
  {
    imageSrc: '/images/omnicom.png',
    activity: 'Deposit',
    note: 'Add funds to your account',
    link: '/deposit'
  },
  {
    imageSrc: '/images/omnicom.png',
    activity: 'Investment',
    note: 'View your investment plans',
    link: '/investment'
  },
  {
    imageSrc: '/images/omnicom.png',
    activity: 'Withdraw',
    note: 'Withdraw funds from your account',
    link: '/withdrawal'
  }
];

const ActivitiesComponent: React.FC = () => {
  return (
    <div className="mx-2 md:mx-12 p-4">
      <h1 className=" md:text-2xl text-sm font-bold text-center align-middle justify-center flex flex-wrap text-black">ACTIVITIES TO KICK OFF</h1>
      {activities.map((activity, index) => (
        <Activity
          key={index}
          imageSrc={activity.imageSrc}
          activity={activity.activity}
          note={activity.note}
          link={activity.link}
        />
      ))}
    </div>
  );
};

export default ActivitiesComponent;
