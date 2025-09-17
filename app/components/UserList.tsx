"use client";

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  specialization?: string;
}

interface UserListProps {
  users: User[];
  title: string;
}

export default function UserList({ users, title }: UserListProps) {
  return (
    <div>
      <div>{title}</div>
      <div>
        {users.map(user => (
          <div key={user.id}>
            <div>Name: {user.name}</div>
            <div>Email: {user.email}</div>
            {user.phone && <div>Phone: {user.phone}</div>}
            {user.specialization && <div>Specialization: {user.specialization}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}