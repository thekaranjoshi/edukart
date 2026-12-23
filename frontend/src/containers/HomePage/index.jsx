import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import Layout from '../../components/Layout'
import { categoryPath } from '../../helpers/categoryPath'
import './style.css'


/**
* @author
* @function HomePage
**/

const HomePage = () => {
  const { categories } = useSelector((state) => state.category)
  const tiles = categories.flatMap((top) => top.children)

  return(
    <Layout>
      <div className="pageWidth">
        <div className="homeHero">
          <h2>Everything for your study desk</h2>
          <p>A student store with invented sample products.</p>
        </div>
        <div className="homeGrid">
          {tiles.map((category) => (
            <Link key={category._id} to={categoryPath(category)} className="homeTile">
              {category.categoryImage && <img src={category.categoryImage} alt="" />}
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
   )

 }

export default HomePage
