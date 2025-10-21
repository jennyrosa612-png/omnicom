// contexts/UserRoleContext.tsx
'use client'
import { createContext, useContext, useEffect, useState } from 'react';

type UserRoleContextType = {
  userRole: string;
  setUserRole: (role: string) => void;
};

const UserRoleContext = createContext<UserRoleContextType>({
  userRole: 'user',
  setUserRole: () => {},
});

export function UserRoleProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState('user');

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const response = await fetch('/api/user-role');
        const data = await response.json();
        if (data.role) {
          setUserRole(data.role);
        }
      } catch (error) {
        console.error('Error fetching user role:', error);
      }
    };

    fetchUserRole();
  }, []);

  return (
    <UserRoleContext.Provider value={{ userRole, setUserRole }}>
      {children}
    </UserRoleContext.Provider>
  );
}

export const useUserRole = () => useContext(UserRoleContext);
