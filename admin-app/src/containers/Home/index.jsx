import React from 'react';
import Layout from '../../components/Layout';
import './style.css';

/**
* @author
* @function Home
**/

const Home = () => {

  return (
    <Layout sidebar>
      <div className="welcome text-center">
            <h1>Welcome to Admin Dashboard</h1>
            <h1>EduKart</h1>
      </div>
    </Layout>
  )

}

export default Home
