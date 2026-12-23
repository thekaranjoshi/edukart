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
    <div className="shell">
        <DemoNotice />
        <Header />
        <MenuHeader />
        <main className="shellMain">{props.children}</main>
        <Footer />
    </div>
   )

 }

export default Layout
