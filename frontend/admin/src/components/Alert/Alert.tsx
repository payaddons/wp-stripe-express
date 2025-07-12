import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { hideAlert } from '../../redux/ducks/application';
import classnames from 'classnames';

export enum Types {
  ERROR = 'error',
  WARNING = 'warning',
  SUCCESS = 'success',
  INFO = 'info',
}

export interface IProps {
  visible: boolean,
  alertType: Types,
  message: string,
  timeout: number,
  hideAlert: () => void,
  dismissible?: boolean,
}

const Alert: React.FC<IProps> = ({ visible, alertType, message, timeout, dismissible = true, hideAlert }) => {
  if(!visible) return null;
  const alertClass = classnames('notice', 'inline', `notice-${alertType}`, { 'is-dismissible': dismissible });
  setTimeout(() => hideAlert(), timeout);

  useEffect(() => {
    var element = document.getElementById('wse-notice');
    element && element.scrollIntoView({behavior: "smooth", block: "end", inline: "nearest"});
  }, []);
  return (
  <div id="wse-notice" className={alertClass}>
    <p>{message}</p>
    {dismissible && 
      <button type="button" className="notice-dismiss" onClick={hideAlert}/>
    }
  </div>);
}

const mapStateToProps = (state) => ({
  ...state.application.alert,
})

export default connect(mapStateToProps, { hideAlert })(Alert);