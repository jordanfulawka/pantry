import { Outlet } from 'react-router';

function AppLayout() {
  return (
    <div>
      app layout
      <Outlet />
    </div>
  );
}

export default AppLayout;
