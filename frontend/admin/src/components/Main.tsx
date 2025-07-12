import React from 'react';
import { createHashHistory } from "history";
import { useTranslation } from 'react-i18next';
import Loading from '../components/Loading/Loading';
import ModeStatus from './ModeStatus';
import SettingPage from '../containers/SettingPage';
import Alert from '../components/Alert/Alert';
import Sidebar from '../components/Sidebar/Sidebar';
import PermissionError from './PermissionError';
import withTabPage from '../hoc/withTabPage';
import {
  Router,
  Switch,
  Route,
} from "react-router-dom";
import { connect } from 'react-redux';
import Nav, { Pages } from './Nav';
import { allowAccess } from "../utils/permission";

const history = createHashHistory();


const Main = ({ language }) => {
  const { i18n } = useTranslation();
  i18n.changeLanguage(language);
  return (
    <Router history={history}>
      <div className="main">
        <Alert />
        <ModeStatus />
        <Loading />
        <Nav pages={Pages} />
        <div className="content">
            <Switch>
              {
                Pages.map(page => {
                  return <Route exactly key={page.name} path={page.path} component={
                    allowAccess(page.role) ? withTabPage(page.component) : PermissionError
                  } />;
                })
              }
              <Route component={withTabPage(SettingPage)} />
            </Switch>
          <Sidebar />
        </div>
      </div>
    </Router>
  )
}

const mapStateToProps = (state, ownProps) => ({
  permission: state.permission,
  language: state.application.language
})

export default connect(mapStateToProps, null)(Main)