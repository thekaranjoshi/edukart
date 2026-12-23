import React from 'react';
import { Link } from 'react-router';
import Layout from '../../components/Layout';
import './style.css';

/**
* @author
* @function Home
**/

const SECTIONS = [
  { to: '/category', title: 'Category', text: 'Arrange the shop menu.' },
  { to: '/products', title: 'Products', text: 'Add or remove products.' },
  { to: '/page', title: 'Page', text: 'Set up campaign banners.' },
  { to: '/orders', title: 'Orders', text: 'Move orders towards delivery.' },
];

const Home = () => {

  return (
    <Layout sidebar>
      <div className="panel welcome">
        <h1>Welcome to Admin Dashboard</h1>
        <p>Manage the EduKart store.</p>
      </div>
      <div className="quickLinks">
        {SECTIONS.map((section) => (
          <Link key={section.to} to={section.to} className="panel quickLink">
            <h5>{section.title}</h5>
            <span>{section.text}</span>
          </Link>
        ))}
      </div>
    </Layout>
  )

}

export default Home
