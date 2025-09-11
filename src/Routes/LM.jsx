// src/Routes/LM.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from '../LMbundle/Compo/Nav';
import Sidebar from '../LMbundle/Compo/Sidebar';
import Dasbrd from '../LMbundle/Bundle/Dasbrd';
import Category from '../LMbundle/Category/Category';
import AddCategory from '../LMbundle/Category/AddCategory';
import DumyValid from '../LMbundle/VAL/DumyValidity';
import AddDumyValidty from '../LMbundle/VAL/AddDumyval';
import DashTable from '../LMbundle/Bundle/DashTop/DashTop';
import Opcodes from '../LMbundle/Operater/Opcodes';
import AddOpcode from '../LMbundle/Operater/AddOpcode';
import Home_Page from '../LMbundle/Dashboard/Home_Page';
import PrivateRoute from '../LMbundle/compo/PrivateRoutee';
import Channel from '../LMbundle/Channel/Channel';
import Add_Channel from '../LMbundle/Channel/Add_Channel';
import Language  from "../LMbundle/Lang/Language";

const LMContent = () => {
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
          <Route path="category" element={<Category />} />
          <Route path="addCategory" element={<AddCategory />} />
          <Route path="validity" element={<DumyValid />} />
          <Route path="addValidity" element={<AddDumyValidty />} />
          <Route path="dashTable" element={<DashTable />} />
          <Route path="opcodes" element={<Opcodes />} />
          <Route path="addOpcode" element={<AddOpcode />} />
          <Route path="channel" element={<Channel />} />
          <Route path="addChannel" element={<Add_Channel />} />
                    <Route path="Language" element={<Language />} />

           
        </Route>
      </Routes>
    </>
  );
};

const LM = () => {
  return <LMContent />;
};

export default LM;
