import React, { useEffect } from 'react';
import './style.css';
import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { getAllCategory } from '../../actions';
import { categoryPath } from '../../helpers/categoryPath';

/**
* @author
* @function MenuHeader
**/

const MenuHeader = () => {

  const category = useSelector(state => state.category);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllCategory());
  }, []);


  const renderCategories = (categories) => {
    let myCategories = [];
    for (let category of categories) {
      myCategories.push(
        <li key={category._id}>
          {
            category.parentId
              ? <Link to={categoryPath(category)} onClick={() => document.activeElement?.blur()}>{category.name}</Link>
              : <span tabIndex={0}>{category.name}</span>
          }
          {category.children.length > 0 ? (<ul>{renderCategories(category.children)}</ul>) : null}
        </li>
      );
    }
    return myCategories;
  }
  return (
    <div className="menuHeader">
      <ul>
        {category.categories.length > 0 ? renderCategories(category.categories) : null}
      </ul>
      {category.error && <div className="formError" style={{ margin: "0 20px" }}>{category.error}</div>}
    </div>
  )

}

export default MenuHeader
