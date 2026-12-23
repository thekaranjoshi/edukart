import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import "./style.css";

/**
 * @author
 * @function
 **/

const Modal = (props) => {
  useEffect(() => {
    if (!props.visible) return;
    const onKey = (e) => e.key === "Escape" && props.onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [props.visible, props.onClose]);

  if (!props.visible) {
    return null;
  }
  return (
    <div className="modalFixedBg">
      <div className="modalBox">
        <button type="button" className="modalClose" onClick={props.onClose} aria-label="Close">
          X
        </button>
        <div className="modalContainer">{props.children}</div>
      </div>
    </div>
  );
};

const MaterialInput = (props) => {
  const [focus, setFocus] = useState(false);
  const [touch, setTouch] = useState(false);
  const raised = focus || Boolean(props.value);

  return (
    <div className="materialInput">
      <label className={`label ${raised ? "focus" : ""}`}>{props.label && `Enter ${props.label}`}</label>
      <div style={{ display: "flex" }}>
        <input
          className="input"
          type={props.type}
          value={props.value}
          onChange={props.onChange}
          aria-label={props.label}
          onFocus={() => {
            setFocus(true);
            setTouch(false);
          }}
          onBlur={(e) => {
            setFocus(false);
            setTouch(e.target.value === "" && !props.optional);
          }}
        />
        {props.rightElement ? props.rightElement : null}
      </div>
      {touch && <div className="requiredHint">{`${props.label} is Required`}</div>}
    </div>
  );
};

const MaterialButton = (props) => {
  return (
    <div style={{ width: "100%", ...props.style }}>
      <button
        type={props.type || "button"}
        className="materialButton"
        style={{
          backgroundColor: props.bgColor,
          color: props.textColor,
          fontSize: props.fontSize,
        }}
        onClick={props.onClick}
        disabled={props.disabled}
      >
        {props.icon && props.icon}
        {props.title && props.title}
      </button>
    </div>
  );
};

const DropdownMenu = (props) => {
  const renderItem = (item) => {
    if (item.external) {
      return <a href={item.href} target="_blank" rel="noreferrer">{item.label}</a>;
    }
    if (item.href) {
      return <Link to={item.href}>{item.label}</Link>;
    }
    return (
      <button type="button" onClick={item.onClick}>
        {item.label}
      </button>
    );
  };

  return (
    <div className="headerDropdownContainer">
      {props.menu}
      <div className="dropdown">
        <div className="upArrow"></div>
        {props.firstMenu}
        <ul className="headerDropdownMenu">
          {props.menus &&
            props.menus.map((item) => <li key={item.label}>{renderItem(item)}</li>)}
        </ul>
      </div>
    </div>
  );
};

const Anchor = (props) => {
  return (
    <button type="button" className="anchorButton" style={props.style} onClick={props.onClick}>
      {props.name}
    </button>
  );
};

const Breed = (props) => {
  return (
    <div className="breed">
      <ul>
        {props.breed &&
          props.breed.map((item, index) => (
            <li key={item.name}>
              {item.href ? <Link to={item.href}>{item.name}</Link> : <span>{item.name}</span>}
              {index < props.breed.length - 1 && props.breedIcon}
            </li>
          ))}
      </ul>
    </div>
  );
};

export { Modal, MaterialInput, MaterialButton, DropdownMenu, Anchor, Breed };
