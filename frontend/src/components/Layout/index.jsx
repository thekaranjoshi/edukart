import React from 'react';
import Footer from '../Footer';
import Header from '../Header';
import MenuHeader from '../MenuHeader';
import DemoNotice from '../DemoNotice';

/**
* @author
* @function Layout
**/

const Layout = (props) => {
  return(
    <>
        <DemoNotice />
        <Header />
        <MenuHeader />
        {props.children}
        <Footer />
    </>
   )

 }

export default Layout
