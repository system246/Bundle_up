// src/Routes/Vodacom.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from '../Vodacom/Compo/Nav';
import Sidebar from '../Vodacom/Compo/Sidebar';
import Dasbrd from '../Vodacom/Bundle/Dasbrd';
import DashTable from '../Vodacom/Bundle/DashTop/DashTop';
import Opcodes from '../Vodacom/Operater/Opcodes';
import AddOpcode from '../Vodacom/Operater/AddOpcode';
import Home_Page from '../Vodacom/Dashboard/Home_Page';
import PrivateRoute from '../Vodacom/compo/PrivateRoutee';
import Channel from '../Vodacom/Channel/Channel';
import Add_Channel from '../Vodacom/Channel/Add_Channel';
import DumyValid from '../Vodacom/VAL/DumyValidity';
import AddDumyValidty from '../Vodacom/VAL/AddDumyval';
import Category from '../Vodacom/Category/Category';
import AddCategory from '../Vodacom/Category/AddCategory';

const VDContent = () => {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <>
      {isLoggedIn && (
        <>
          <Nav />
          <Sidebar />
        </>
      )}

      <Routes>
        <Route element={<PrivateRoute />}>
          <Route path="status" element={<Home_Page />} />
          <Route path="bundle" element={<Dasbrd />} />
          <Route path="dashTable" element={<DashTable />} />
          <Route path="opcodes" element={<Opcodes />} />
          <Route path="addOpcode" element={<AddOpcode />} />
          <Route path="channel" element={<Channel />} />
          <Route path="addChannel" element={<Add_Channel />} />
          <Route path="category" element={<Category />} />
          <Route path="addCategory" element={<AddCategory />} />
          <Route path="validity" element={<DumyValid />} />
          <Route path="addValidity" element={<AddDumyValidty />} />
        </Route>
      </Routes>
    </>
  );
};

const Voda = () => {
  return <VDContent />;
};

export default Voda;
