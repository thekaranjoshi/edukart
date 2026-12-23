import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import Layout from '../../components/Layout'
import { categoryPath } from '../../helpers/categoryPath'
import heroArt from '../../images/login-art.svg'
import './style.css'


/**
* @author
* @function HomePage
**/

const HomePage = () => {
  const { categories, loaded, error } = useSelector((state) => state.category)
  const tiles = categories.flatMap((top) => top.children)
  const featured = tiles.find((category) => category.type === 'store')

  return(
    <Layout>
      <div className="pageWidth">
        <div className="homeHero">
          <div>
            <h2>Everything for your study desk</h2>
            <p>A student store with invented sample products.</p>
            {featured && (
              <Link className="heroButton" to={categoryPath(featured)}>Browse {featured.name}</Link>
            )}
          </div>
          <img src={heroArt} alt="" />
        </div>

        <h3 className="sectionTitle">Shop by category</h3>
        {!loaded && !error && (
          <div className="emptyState"><span className="spinner" />Loading...</div>
        )}
        {loaded && tiles.length === 0 && (
          <div className="emptyState">No categories yet. Add some in the admin dashboard.</div>
        )}
        <div className="homeGrid">
          {tiles.map((category) => (
            <Link key={category._id} to={categoryPath(category)} className="homeTile">
              <span className="homeTileImage">
                {category.categoryImage && <img src={category.categoryImage} alt="" />}
              </span>
              <span className="homeTileName">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
   )

 }

export default HomePage
