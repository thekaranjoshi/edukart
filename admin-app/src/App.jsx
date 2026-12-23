import React, { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import Home from './containers/Home';
import Signin from './containers/Signin';
import PrivateRoute from './components/HOC/PrivateRoute';
import { useDispatch, useSelector } from 'react-redux';
import { isUserLoggedIn, getInitialData } from './actions';
import Products from './containers/Products';
import Orders from './containers/Orders';
import Category from './containers/Category';
import NewPage from './containers/NewPage';



function App() {

  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth)


  //componentDidMount or componentDidUpdate
  useEffect(() => {
    if (!auth.authenticate) {
      dispatch(isUserLoggedIn());
    }
    if(auth.authenticate){
      dispatch(getInitialData());
    }
  }, [auth.authenticate]);

  const secure = (element) => <PrivateRoute>{element}</PrivateRoute>;

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={secure(<Home />)} />
        <Route path="/page" element={secure(<NewPage />)} />
        <Route path="/category" element={secure(<Category />)} />
        <Route path="/products" element={secure(<Products />)} />
        <Route path="/orders" element={secure(<Orders />)} />

        <Route path="/signin" element={<Signin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
