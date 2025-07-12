import React from 'react';
import { connect } from 'react-redux';
import { useHistory } from "react-router-dom";
import { MODE } from '../../consts/Enum';
import './index.scss';

export interface IProps {
  mode: MODE,
}

const Alert: React.FC<IProps> = ({ mode = MODE.TEST }) => {
  let history = useHistory();
  const handleClick = () => {
    history.push('/setting');
  }
  return (
    <div className="mode-status__container">
      <span className={mode === MODE.TEST ? 'test' : 'live'} onClick={handleClick}>{mode} mode</span>
    </div>);
}

const mapStateToProps = (state) => ({
  mode: state.setting.mode,
})

export default connect(mapStateToProps, null)(Alert);